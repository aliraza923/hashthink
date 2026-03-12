import React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Transaction } from "@/constants/types"
import { cn, exportExcel } from "@/lib/utils"
import { Button } from "../ui/button"

const DateFormater = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

const statusStyles: Record<string, string> = {
  Approved: "bg-emerald-100 text-emerald-700",
  Pending: "bg-amber-100 text-amber-700",
}

const downloadFile = (transaction: Transaction) => {
  const payload = [
    {
      Reference: transaction.reference,
      To: transaction.user.name,
      Date: DateFormater.format(new Date(transaction.timestamp)),
      PaidWith: transaction.paidWith,
      Amount: transaction.amount,
      Status: transaction.status,
    }
  ]

  exportExcel(transaction.user.name, payload)
}

export function TransactionListMobile({
  transactions,
}: {
  transactions: Transaction[]
}) {
  return (
    <div className="block space-y-3 md:hidden">
      {transactions.length === 0 && (
        <div className="rounded-2xl border border-border/70 bg-white/70 p-6 text-center text-sm text-muted-foreground">
          No transactions found
        </div>
      )}

      {transactions.map((item) => (
        <div
          key={item.id}
          className="space-y-4 rounded-2xl border border-border/70 bg-white/80 p-4 text-sm shadow-sm transition hover:bg-white"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Reference
              </p>
              <p className="mt-1 font-medium text-foreground">
                {item.reference}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {DateFormater.format(new Date(item.timestamp))}
              </p>
            </div>
            <span
              className={cn(
                "rounded-full px-3 py-1 text-xs font-semibold",
                statusStyles[item.status]
              )}
            >
              {item.status}
            </span>
          </div>

          <div className="grid gap-4 text-xs text-muted-foreground sm:grid-cols-2">
            <div>
              <p className="text-[11px] uppercase tracking-[0.15em]">To</p>
              <p className="mt-1 text-sm font-medium text-foreground">
                {item.user.name}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.15em]">Paid with</p>
              <p className="mt-1 text-sm font-medium text-foreground">
                {item.paidWith}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                Amount
              </p>
              <p className="mt-1 text-base font-semibold text-foreground">
                {item.amount}
              </p>
            </div>
            <Button variant="link" className="h-auto px-0 text-xs" onClick={() => downloadFile(item)}>
              Download
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}

export function TransactionListDesktop({
  transactions,
}: {
  transactions: Transaction[]
}) {
  return (
    <div className="hidden overflow-hidden rounded-2xl border border-border/70 md:block">
      <Table>
        <TableHeader className="bg-muted/40 text-xs uppercase tracking-[0.15em] text-muted-foreground">
          <TableRow>
            <TableHead className="w-10">#</TableHead>
            <TableHead>Reference</TableHead>
            <TableHead>To</TableHead>
            <TableHead>Date &amp; Time</TableHead>
            <TableHead>Paid with</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((item, index) => (
            <TableRow key={item.id}>
              <TableCell className="text-muted-foreground">
                {index + 1}
              </TableCell>
              <TableCell className="font-medium">{item.reference}</TableCell>
              <TableCell>{item.user.name}</TableCell>
              <TableCell>
                <div className="text-xs text-muted-foreground">
                  {DateFormater.format(new Date(item.timestamp))}
                </div>
              </TableCell>
              <TableCell className="text-xs text-muted-foreground">
                {item.paidWith}
              </TableCell>
              <TableCell className="font-semibold">{item.amount}</TableCell>
              <TableCell>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-semibold",
                    statusStyles[item.status]
                  )}
                >
                  {item.status}
                </span>
              </TableCell>
              <TableCell>
                <Button variant="link" className="h-auto px-0 text-xs" onClick={() => downloadFile(item)}>
                  Download
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {transactions.length === 0 && (
            <TableRow>
              <TableCell colSpan={8}>
                <div className="my-3 text-center text-lg text-muted-foreground">
                  No transactions found
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
