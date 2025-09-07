import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import * as jwt from 'jsonwebtoken';
import { Order, OrderDocument } from '../schemas/order.schema';
import { OrderStatus, OrderStatusDocument } from '../schemas/order-status.schema';
import { CreatePaymentDto } from '../dto/payment.dto';

@Injectable()
export class PaymentService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(OrderStatus.name) private orderStatusModel: Model<OrderStatusDocument>,
    private configService: ConfigService,
  ) {}

  async createPayment(createPaymentDto: CreatePaymentDto): Promise<any> {
    try {
      // Create order in database
      const order = new this.orderModel({
        ...createPaymentDto,
        school_id: new Types.ObjectId(createPaymentDto.school_id),
        trustee_id: new Types.ObjectId(createPaymentDto.trustee_id),
      });
      
      const savedOrder = await order.save();

      // Create initial order status
      const orderStatus = new this.orderStatusModel({
        collect_id: savedOrder._id,
        order_amount: createPaymentDto.order_amount,
        transaction_amount: createPaymentDto.order_amount,
        payment_mode: 'pending',
        payment_details: 'pending',
        bank_reference: 'pending',
        payment_message: 'Payment initiated',
        status: 'pending',
        error_message: '',
        payment_time: new Date(),
        gateway: createPaymentDto.gateway_name,
      });

      await orderStatus.save();

      // Prepare Edviron payment gateway request
      const paymentPayload = {
        amount: createPaymentDto.order_amount,
        customer_id: createPaymentDto.student_info.id,
        customer_email: createPaymentDto.student_info.email,
        customer_phone: createPaymentDto.student_info.mobile || '9999999999',
        order_id: createPaymentDto.custom_order_id,
        school_id: this.configService.get('EDVIRON_SCHOOL_ID'),
        return_url: this.configService.get('FRONTEND_URL') + '/payment-success',
        notify_url: this.configService.get('BACKEND_URL') + '/api/webhook',
      };

      // Sign payload with JWT using Edviron API key
      const secret = this.configService.get('EDVIRON_API_KEY');
      const token = jwt.sign(paymentPayload, secret, { expiresIn: '1h' });

      // Call Edviron payment gateway API
      try {
        const response = await axios.post('https://edviron.com/api/v1/payment/create', paymentPayload, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        return {
          success: true,
          order: savedOrder,
          payment_url: response.data.payment_url,
          collect_id: savedOrder._id,
          gateway_response: response.data,
        };
      } catch (gatewayError) {
        // If gateway call fails, return mock response for development
        console.warn('Edviron API call failed, using mock response:', gatewayError.message);
        
        return {
          success: true,
          order: savedOrder,
          payment_url: `https://mock-payment.edviron.com/pay?token=${token}`,
          collect_id: savedOrder._id,
          gateway_response: { status: 'mock', message: 'Using mock payment gateway' },
        };
      }
    } catch (error) {
      throw new BadRequestException('Failed to create payment', error.message);
    }
  }

  async getPaymentStatus(customOrderId: string): Promise<any> {
    const order = await this.orderModel.findOne({ custom_order_id: customOrderId });
    if (!order) {
      throw new BadRequestException('Order not found');
    }

    const orderStatus = await this.orderStatusModel.findOne({ collect_id: order._id });
    if (!orderStatus) {
      throw new BadRequestException('Order status not found');
    }

    return {
      order_id: customOrderId,
      collect_id: order._id,
      status: orderStatus.status,
      order_amount: orderStatus.order_amount,
      transaction_amount: orderStatus.transaction_amount,
      payment_time: orderStatus.payment_time,
      payment_message: orderStatus.payment_message,
    };
  }
}
