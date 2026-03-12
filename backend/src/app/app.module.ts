import { Module } from '@nestjs/common';
import { TransactionModule } from './transaction/transaction.module';
import { CurrencyModule } from './currency/currency.module';

@Module({
  imports: [TransactionModule, CurrencyModule],
})
export class AppModule { }
