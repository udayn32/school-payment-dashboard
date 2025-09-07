import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { TransactionService } from './transaction.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('transactions')
@UseGuards(JwtAuthGuard)
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  @Get()
  async getAllTransactions(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
    @Query('sort') sort: string = 'createdAt',
    @Query('order') order: string = 'desc',
  ) {
    return this.transactionService.getAllTransactions(
      parseInt(page),
      parseInt(limit),
      sort,
      order,
    );
  }

  @Get('school/:schoolId')
  async getTransactionsBySchool(
    @Param('schoolId') schoolId: string,
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
  ) {
    return this.transactionService.getTransactionsBySchool(
      schoolId,
      parseInt(page),
      parseInt(limit),
    );
  }
}

@Controller('transaction-status')
@UseGuards(JwtAuthGuard)
export class TransactionStatusController {
  constructor(private readonly transactionService: TransactionService) {}

  @Get(':customOrderId')
  async getTransactionStatus(@Param('customOrderId') customOrderId: string) {
    return this.transactionService.getTransactionStatus(customOrderId);
  }
}
