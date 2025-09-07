import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from '../schemas/order.schema';
import { OrderStatus, OrderStatusDocument } from '../schemas/order-status.schema';
import { WebhookLog, WebhookLogDocument } from '../schemas/webhook-log.schema';
import { WebhookDto } from '../dto/webhook.dto';

@Injectable()
export class WebhookService {
  private readonly logger = new Logger(WebhookService.name);

  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(OrderStatus.name) private orderStatusModel: Model<OrderStatusDocument>,
    @InjectModel(WebhookLog.name) private webhookLogModel: Model<WebhookLogDocument>,
  ) {}

  async processWebhook(webhookDto: WebhookDto): Promise<any> {
    const { status, order_info } = webhookDto;
    
    try {
      // Log the webhook
      const webhookLog = new this.webhookLogModel({
        order_id: order_info.order_id,
        status_code: status,
        payload: webhookDto,
        processed: false,
        webhook_time: new Date(),
      });

      await webhookLog.save();

      // Find the order by custom_order_id or collect_id
      let order = await this.orderModel.findOne({ custom_order_id: order_info.order_id });
      
      if (!order) {
        // Try to find by ObjectId if order_id is a valid ObjectId
        try {
          order = await this.orderModel.findById(order_info.order_id);
        } catch (error) {
          this.logger.error(`Order not found for order_id: ${order_info.order_id}`);
          await this.webhookLogModel.findByIdAndUpdate(webhookLog._id, {
            processed: false,
            error_message: 'Order not found',
          });
          return { success: false, message: 'Order not found' };
        }
      }

      if (!order) {
        this.logger.error(`Order not found for order_id: ${order_info.order_id}`);
        await this.webhookLogModel.findByIdAndUpdate(webhookLog._id, {
          processed: false,
          error_message: 'Order not found',
        });
        return { success: false, message: 'Order not found' };
      }

      // Prepare update data - only include fields that are provided
      const updateData: any = {
        order_amount: order_info.order_amount,
        transaction_amount: order_info.transaction_amount,
        status: order_info.status,
        gateway: order_info.gateway,
        payment_time: order_info.payment_time ? new Date(order_info.payment_time) : new Date(),
      };

      // Add optional fields only if they are provided
      if (order_info.payment_mode) updateData.payment_mode = order_info.payment_mode;
      if (order_info.payment_details) updateData.payment_details = order_info.payment_details;
      if (order_info.bank_reference) updateData.bank_reference = order_info.bank_reference;
      if (order_info.payment_message) updateData.payment_message = order_info.payment_message;
      if (order_info.error_message) updateData.error_message = order_info.error_message;

      // Update or create order status
      const orderStatus = await this.orderStatusModel.findOneAndUpdate(
        { collect_id: order._id },
        updateData,
        { new: true, upsert: true }
      );

      // Mark webhook as processed
      await this.webhookLogModel.findByIdAndUpdate(webhookLog._id, {
        processed: true,
      });

      this.logger.log(`Webhook processed successfully for order: ${order_info.order_id}`);

      return {
        success: true,
        message: 'Webhook processed successfully',
        order_id: order_info.order_id,
        status: order_info.status,
        collect_id: order._id,
        updated_fields: Object.keys(updateData),
      };

    } catch (error) {
      this.logger.error(`Failed to process webhook: ${error.message}`);
      return {
        success: false,
        message: 'Failed to process webhook',
        error: error.message,
      };
    }
  }
}
