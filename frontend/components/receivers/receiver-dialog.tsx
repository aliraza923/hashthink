"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { Search, X } from "lucide-react"
import { GroupedTransaction } from "@/constants/types"
import { useCurrency } from "@/store/currency"
import { useDebounce } from "@/hooks/use-debounce"
import { TransactionListDesktop, TransactionListMobile } from "./transaction-list"
import { END_POINTS } from "@/constants/url"
import { useMutation } from "@tanstack/react-query"

export function ReceiverDialog({
  open,
  onOpenChange,
  receiver,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void,
  receiver: GroupedTransaction
}) {
  const transactions = receiver ? receiver.transactions : []
  const { currencies, selected, setSelected } = useCurrency()
  const [search, setSearch] = useState("")
  const { debouncedValue } = useDebounce(search, 1000);

  const { mutate: simulateUserTransactions } = useMutation({
    mutationFn: async () => fetch(END_POINTS.TRANSACTIONS_SIMULATE + '?user=' + receiver.user.id, {
      method: "POST",
    }),
  })

  const defaultCurrency = selected || currencies?.[0]?.code;

  const query = debouncedValue.trim().toLowerCase();
  const filteredTransactions = query
    ? transactions.filter(
      (item) => item.currency === defaultCurrency &&
        (item.user.name.toLowerCase().includes(query) ||
          item.status.toLowerCase().includes(query))
    )
    : transactions.filter((item) => item.currency === defaultCurrency);

  const transactionCountByCurrency = transactions ? transactions.reduce((acc, tx) => {
    if (!acc[tx.currency]) {
      acc[tx.currency] = 0;
    }
    acc[tx.currency]++;
    return acc;
  }, {} as Record<string, number>) : {};

  const orderedById = filteredTransactions.sort((a, b) => a.id - b.id)

  if (!receiver) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="w-full max-w-4xl gap-6 rounded-3xl border border-white/60 bg-white p-6 shadow-[0_30px_80px_-45px_rgba(15,23,42,0.6)] sm:max-w-4xl"
        showCloseButton={false}
      >
        <DialogHeader className="gap-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                {receiver.user.name}
              </h2>
              <p className="text-xs text-muted-foreground">{receiver.user.email}</p>
              <a className="mt-2 inline-flex text-xs font-semibold text-amber-700" href="#">
                Send Them Money →
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => simulateUserTransactions()}>
                Simulate User
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full"
                onClick={() => onOpenChange(false)}
              >
                <X className="size-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-5">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Currencies they use
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {currencies.map((currency) => (
                <button
                  key={currency.code}
                  type="button"
                  onClick={() => setSelected(currency.code)}
                  className={cn(
                    "flex min-w-27 flex-col items-center gap-1 rounded-2xl border px-4 py-3 text-center text-xs transition",
                    defaultCurrency === currency.code
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-border/70 bg-white"
                  )}
                >
                  <div className="text-sm font-semibold">{currency.code}</div>
                  <div className="text-[11px] text-muted-foreground">
                    {transactionCountByCurrency?.[currency.code] || 0} transactions
                  </div>
                </button>
              ))}
            </div>
          </div>

          <Separator />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">Transactions History With Kasra</p>
              <p className="text-xs text-muted-foreground">{defaultCurrency} selected</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by to or status"
                  className="h-9 w-56 rounded-full pl-9 text-xs"
                />
              </div>
              <Button variant="outline" size="icon" className="rounded-full">
                <Search className="size-4" />
              </Button>
            </div>
          </div>

          <div className="overflow-y-scroll max-h-64">
            <TransactionListMobile transactions={orderedById} />
            <TransactionListDesktop transactions={orderedById} />
          </div>

          <p className="text-xs text-muted-foreground">
            You&apos;ve created this customer on 22 Dec 2024
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
