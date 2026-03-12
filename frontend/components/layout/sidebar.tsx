"use client"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
    SidebarSeparator,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
    ArrowLeftRight,
    CreditCard,
    Settings,
    Users,
    Wallet,
} from "lucide-react"

const navigation = [
    { label: "Wallet", icon: Wallet },
    { label: "Exchange", icon: ArrowLeftRight },
    { label: "Transactions", icon: CreditCard },
    { label: "Receivers", icon: Users, active: true },
]

export function SidebarComponent() {
    return (
        <Sidebar collapsible="icon" className="border-r border-border/70">
            <SidebarHeader className="gap-3">
                <div className="flex items-center gap-3 px-2">
                    <div className="grid size-10 place-items-center rounded-full bg-slate-900 text-xs font-semibold text-white">
                        Any
                    </div>
                    <div className="text-sm font-semibold">Any logo</div>
                </div>
            </SidebarHeader>
            <SidebarSeparator />
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Overview</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {navigation.map((item) => (
                                <SidebarMenuItem key={item.label}>
                                    <SidebarMenuButton isActive={item.active} tooltip={item.label}>
                                        <item.icon />
                                        <span>{item.label}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarSeparator />
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip="Settings">
                            <Settings />
                            <span>Settings</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <div className="flex items-center gap-3 rounded-md px-2 py-1.5 text-sm">
                            <Avatar className="size-8">
                                <AvatarFallback>KS</AvatarFallback>
                            </Avatar>
                            <div className="leading-tight">
                                <div className="text-xs text-muted-foreground">Kasra</div>
                                <div className="font-medium">kasra@email.com</div>
                            </div>
                        </div>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    )
}
