import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TransactionController, TransactionStatusController } from './transaction.controller';
import { TransactionService } from './transaction.service';
import { Order, OrderSchema } from '../schemas/order.schema';
import { OrderStatus, OrderStatusSchema } from '../schemas/order-status.schema';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Order.name, schema: OrderSchema },
      { name: OrderStatus.name, schema: OrderStatusSchema },
    ]),
    AuthModule,
  ],
  controllers: [TransactionController, TransactionStatusController],
  providers: [TransactionService],
})
export class TransactionModule {}
