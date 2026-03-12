import React from 'react'
import { SidebarInset, SidebarProvider } from '../ui/sidebar'
import { SidebarComponent } from './sidebar'

export function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider defaultOpen>
            <SidebarComponent />
            <SidebarInset className="relative overflow-hidden bg-[#f4f2ed]">
                <div className="relative flex min-h-svh flex-col gap-10 px-6 py-8">
                    {children}
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}
