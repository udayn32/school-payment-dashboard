import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Order, OrderDocument } from '../schemas/order.schema';
import { OrderStatus, OrderStatusDocument } from '../schemas/order-status.schema';

@Injectable()
export class TransactionService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(OrderStatus.name) private orderStatusModel: Model<OrderStatusDocument>,
  ) {}

  async getAllTransactions(page: number = 1, limit: number = 10, sort: string = 'createdAt', order: string = 'desc'): Promise<any> {
    const skip = (page - 1) * limit;
    const sortOrder = order === 'desc' ? -1 : 1;

    const pipeline: any[] = [
      {
        $lookup: {
          from: 'orderstatuses',
          localField: '_id',
          foreignField: 'collect_id',
          as: 'status_info'
        }
      },
      {
        $unwind: '$status_info'
      },
      {
        $project: {
          collect_id: '$_id',
          school_id: 1,
          gateway: '$gateway_name',
          order_amount: '$order_amount',
          transaction_amount: '$status_info.transaction_amount',
          status: '$status_info.status',
          custom_order_id: 1,
          student_info: 1,
          payment_time: '$status_info.payment_time',
          payment_mode: '$status_info.payment_mode',
          bank_reference: '$status_info.bank_reference',
          createdAt: 1,
        }
      },
      {
        $sort: { [sort]: sortOrder }
      },
      {
        $skip: skip
      },
      {
        $limit: limit
      }
    ];

    const transactions = await this.orderModel.aggregate(pipeline);
    const total = await this.orderModel.countDocuments();

    return {
      transactions,
      pagination: {
        current_page: page,
        total_pages: Math.ceil(total / limit),
        total_records: total,
        per_page: limit,
      }
    };
  }

  async getTransactionsBySchool(schoolId: string, page: number = 1, limit: number = 10): Promise<any> {
    const skip = (page - 1) * limit;

    const pipeline: any[] = [
      {
        $match: { school_id: new Types.ObjectId(schoolId) }
      },
      {
        $lookup: {
          from: 'orderstatuses',
          localField: '_id',
          foreignField: 'collect_id',
          as: 'status_info'
        }
      },
      {
        $unwind: '$status_info'
      },
      {
        $project: {
          collect_id: '$_id',
          school_id: 1,
          gateway: '$gateway_name',
          order_amount: '$order_amount',
          transaction_amount: '$status_info.transaction_amount',
          status: '$status_info.status',
          custom_order_id: 1,
          student_info: 1,
          payment_time: '$status_info.payment_time',
          payment_mode: '$status_info.payment_mode',
          bank_reference: '$status_info.bank_reference',
        }
      },
      {
        $sort: { createdAt: -1 }
      },
      {
        $skip: skip
      },
      {
        $limit: limit
      }
    ];

    const transactions = await this.orderModel.aggregate(pipeline);
    const total = await this.orderModel.countDocuments({ school_id: new Types.ObjectId(schoolId) });

    return {
      transactions,
      pagination: {
        current_page: page,
        total_pages: Math.ceil(total / limit),
        total_records: total,
        per_page: limit,
      }
    };
  }

  async getTransactionStatus(customOrderId: string): Promise<any> {
    const order = await this.orderModel.findOne({ custom_order_id: customOrderId });
    if (!order) {
      return { error: 'Transaction not found' };
    }

    const orderStatus = await this.orderStatusModel.findOne({ collect_id: order._id });
    if (!orderStatus) {
      return { error: 'Transaction status not found' };
    }

    return {
      custom_order_id: customOrderId,
      collect_id: order._id,
      status: orderStatus.status,
      order_amount: orderStatus.order_amount,
      transaction_amount: orderStatus.transaction_amount,
      payment_time: orderStatus.payment_time,
      payment_message: orderStatus.payment_message,
      gateway: orderStatus.gateway,
    };
  }
}
