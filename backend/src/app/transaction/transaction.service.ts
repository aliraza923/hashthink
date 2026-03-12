import { Injectable } from '@nestjs/common';
import transactions from '../../../mock/transaction.json';
import { GroupedTransaction, Transaction } from 'src/utils/constants/types';
import { TransactionGateway } from './transaction.gateway';
import { sleep } from 'src/utils/helper/helper';

@Injectable()
export class TransactionService {
    constructor(
        private readonly transactionGateway: TransactionGateway,
    ) { }

    getGroupedTransactions() {
        const groupedTxs: Record<number, GroupedTransaction> = transactions.reduce((acc, tx) => {
            const key = tx.user.id;
            if (!acc[key]) {
                acc[key] = {
                    user: tx.user,
                    currencies: [],
                    transactions: [],
                };
            }
            if (!acc[key].currencies.includes(tx.currency)) {
                acc[key].currencies.push(tx.currency);
            }
            acc[key].transactions.push(tx);

            return acc;
        }, {} as Record<number, GroupedTransaction>);

        return Object.values(groupedTxs);
    }

    getTransactions(currency?: string) {
        if (currency) {
            return transactions.filter(transaction => transaction.currency === currency);
        }

        return transactions;
    }

    simulateTransaction(userId?: number) {
        let txs: Transaction[];
        if (userId) {
            txs = transactions.filter(tx => tx.user.id === userId);
        } else {
            txs = transactions;
        }

        const pending = txs.filter(t => t.status === "Pending")

        if (!pending.length) return;

        this.queueTx(pending);
    }

    // Simulate transactions queue
    async queueTx(txs: Transaction[]) {
        await sleep();
        if (!txs.length) return;

        const firstTx = txs.shift();
        if (!firstTx) return;

        this.transactionGateway.emitTransactionUpdate({
            ...firstTx,
            status: "Approved",
        });

        this.queueTx(txs);
    }
}
