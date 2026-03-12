import { Fraunces, Space_Grotesk } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/layout";
import Providers from "@/components/providers";

const fontSans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontDisplay = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", "font-sans", fontSans.variable, fontDisplay.variable)}
    >
      <body>
        <TooltipProvider>
          <Providers>
            <AppLayout>
              {children}
            </AppLayout>
          </Providers>
        </TooltipProvider>
      </body>
    </html>
  )
}
