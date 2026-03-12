import { Controller, Get, Post, Query } from '@nestjs/common';
import { TransactionService } from './transaction.service';

@Controller('transaction')
export class TransactionController {
  constructor(
    private readonly transactionService: TransactionService,
  ) { }

  @Get('grouped')
  getTransactionsGrouped() {
    return this.transactionService.getGroupedTransactions();
  }

  @Get()
  getTransactions(@Query('currency') currency?: string) {
    return this.transactionService.getTransactions(currency);
  }

  @Post('simulate')
  simulateTransaction(@Query('user') user: string) {
    return this.transactionService.simulateTransaction(+user);
  }
}
