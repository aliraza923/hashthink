import { GroupedTransaction } from "@/constants/types";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { getCountry } from "@/store/currency";
import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
    Approved: "bg-emerald-100 text-emerald-700",
    Pending: "bg-amber-100 text-amber-700",
}

export default function ReceiverListMobile({ transactions, setReceiverId }: { transactions: GroupedTransaction[], setReceiverId: (id: number) => void }) {
    return (
        <div className="md:hidden block space-y-4">
            {transactions.map((item) => (
                <div key={item.user.id} className="space-y-4 p-4 text-sm shadow-sm bg-white/75 hover:bg-white rounded-2xl border border-border/70">
                    <div className="flex items-center gap-4">
                        <Avatar className="size-10">
                            <AvatarFallback>{item.user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-col">
                            <div>
                                {item.user.name}
                            </div>
                            <div>
                                {item.user.email}
                            </div>
                        </div>
                    </div>
                    <div className='flex gap-2 items-center ml-4'>
                        {item.currencies.map((currency, index) => (
                            <Avatar key={index} className="size-8 -ml-4 hover:-mt-4 transition-all duration-300">
                                <AvatarImage src={`https://flagsapi.com/${getCountry(currency)}/flat/32.png`} />
                                <AvatarFallback>{currency}</AvatarFallback>
                            </Avatar>
                        ))}
                    </div>
                    <Button variant="outline" onClick={() => setReceiverId(item.user.id)}>
                        View receiver
                    </Button>
                </div>
            ))}
        </div>
    )
}

export function ReceiverListDesktop({ transactions, setReceiverId }: { transactions: GroupedTransaction[], setReceiverId: (id: number) => void }) {
    return (
        <div className="hidden md:block">
            <Table className='bg-white rounded-2xl' >
                <TableHeader className="bg-muted/40 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                    <TableRow>
                        <TableHead className="w-10">#</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Transactions</TableHead>
                        <TableHead>Currencies</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {transactions.map((item, index) => (
                        <TableRow key={item.user.id}>
                            <TableCell className="text-muted-foreground">{index + 1}</TableCell>
                            <TableCell className="flex gap-2 items-center">
                                <Avatar className="size-8">
                                    <AvatarFallback>{item.user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                {item.user.name}
                            </TableCell>
                            <TableCell>{item.user.email}</TableCell>
                            <TableCell>
                                <div className='flex gap-2 items-center'>
                                    <span
                                        className={cn(
                                            "rounded-full px-3 py-1 text-xs font-semibold",
                                            statusStyles.Pending
                                        )}
                                    >
                                        {item.transactions.filter(tx => tx.status === "Pending").length} pending
                                    </span>
                                    <span
                                        className={cn(
                                            "rounded-full px-3 py-1 text-xs font-semibold",
                                            statusStyles.Approved
                                        )}
                                    >
                                        {item.transactions.filter(tx => tx.status === "Approved").length} approved
                                    </span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className='flex gap-2 items-center'>
                                    {item.currencies.map((currency, index) => (
                                        <Avatar key={index} className="size-8 -ml-4 hover:-mt-4 transition-all duration-300">
                                            <AvatarImage src={`https://flagsapi.com/${getCountry(currency)}/flat/32.png`} />
                                            <AvatarFallback>{currency}</AvatarFallback>
                                        </Avatar>
                                    ))}
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-3 text-xs">
                                    <Button variant="link" className="h-auto px-0 text-xs" onClick={() => setReceiverId(item.user.id)}>
                                        View receiver
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}