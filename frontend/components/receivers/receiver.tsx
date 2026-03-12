"use client"

import { Currency, GroupedTransaction } from '@/constants/types'
import { Input } from "@/components/ui/input"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Search } from "lucide-react"
import { useEffect, useState } from 'react'
import { ReceiverDialog } from './receiver-dialog'
import { useDebounce } from '@/hooks/use-debounce'
import { useTransactionStore } from '@/store/transactions'
import { initSocket } from '@/lib/sockit'
import { useCurrency } from '@/store/currency'
import ReceiverListMobile, { ReceiverListDesktop } from './receiver-list'
import { END_POINTS } from '@/constants/url'
import { Button } from '../ui/button'
import { useMutation } from '@tanstack/react-query'

export default function Receiver({ transactions: initialTransactions, currencies }: { transactions: GroupedTransaction[], currencies: Currency[] }) {
    const [search, setSearch] = useState("")
    const { debouncedValue } = useDebounce(search, 1000);
    const { transactions, setTransactions } = useTransactionStore()
    const { setCurrencies } = useCurrency()

    const [receiverId, setReceiverId] = useState<number>()


    const { mutate: simulateTransactions } = useMutation({
        mutationFn: async () => fetch(END_POINTS.TRANSACTIONS_SIMULATE, {
            method: "POST",
        }),
    })

    const query = debouncedValue.trim().toLowerCase()
    const filteredTransactions = query ? transactions.filter(
        (item) =>
            item.user.name.toLowerCase().includes(query) ||
            item.user.email.toLowerCase().includes(query)
    ) : transactions

    const selectedReceiver = receiverId ? transactions.find(tx => tx.user.id === receiverId) : undefined

    useEffect(() => {
        setTransactions(initialTransactions)
        setCurrencies(currencies)
        initSocket()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])


    return (
        <>
            <div className="flex flex-col gap-6 rounded-3xl border border-border/70 bg-white/80 px-6 py-5 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.55)] backdrop-blur md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col md:flex-row flex-wrap md:items-center gap-3">
                    <SidebarTrigger className="md:hidden" />
                    <div>
                        <h1 className="text-3xl font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                            Receivers
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Manage recipients and view transaction history.
                        </p>
                    </div>
                </div>
                <div className="flex flex-1 flex-wrap items-center justify-end gap-3">
                    <div className="relative md:min-w-55 flex-1 md:max-w-70">
                        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Search a name or email"
                            className="h-10 rounded-full pl-9"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </div>
                    <Button variant="outline" onClick={() => simulateTransactions()}>
                        Simulate
                    </Button>
                </div>
            </div>
            <ReceiverListMobile transactions={filteredTransactions} setReceiverId={setReceiverId} />
            <ReceiverListDesktop transactions={filteredTransactions} setReceiverId={setReceiverId} />
            <ReceiverDialog open={!!selectedReceiver} onOpenChange={() => setReceiverId(undefined)} receiver={selectedReceiver!} />
        </>
    )
}
