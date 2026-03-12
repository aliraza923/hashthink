export type Transaction = {
    id: number,
    reference: string,
    user: {
        id: number,
        name: string,
        email: string
    },
    amount: number,
    currency: string,
    status: string,
    timestamp: number,
    paidWith: string
}

export type GroupedTransaction = {
    user: {
        id: number,
        name: string,
        email: string
    },
    currencies: string[],
    transactions: Transaction[]
}

export type Currency = {
    id: number,
    code: string,
    name: string,
    country: string,
    symbol: number
    default: boolean
}