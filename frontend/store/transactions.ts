import { GroupedTransaction, Transaction } from '@/constants/types';
import { create } from 'zustand';
import { combine } from 'zustand/middleware'

export type TransactionStore = {
    transactions: GroupedTransaction[],
}

const initialState: TransactionStore = {
    transactions: [],
}

export const useTransactionStore = create(
    combine(
        initialState,
        (set) => ({
            setTransactions: (transactions: GroupedTransaction[]) => {
                set((state) => ({
                    ...state,
                    transactions,
                }))
            },
            transactionUpdate: (transaction: Transaction) => {
                set((state) => {
                    const transactions = state.transactions;
                    const userIndex = transactions.findIndex(tx => tx.user.id === transaction.user.id);
                    if (userIndex === -1) return state;

                    const user = transactions[userIndex];
                    const txIndex = user.transactions.findIndex(tx => tx.id === transaction.id);
                    if (txIndex === -1) return state;

                    user.transactions[txIndex] = {
                        ...user.transactions[txIndex],
                        ...transaction,
                    }

                    transactions[userIndex] = user;
                    return {
                        ...state,
                        transactions,
                    }
                })
            },
            transactionCreate: (transaction: Transaction) => {
                set((state) => ({
                    ...state,
                    transactions: state.transactions.map(tx => {
                        if (tx.user.id === transaction.user.id) {
                            return {
                                ...tx,
                                transactions: [
                                    ...tx.transactions,
                                    transaction,
                                ]
                            }
                        }
                        return tx;
                    })
                }))
            }
        }),
    ),
);