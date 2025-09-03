import type React from "react"
import type { Metadata } from "next"
import { QueryProvider } from "@/lib/query-client"

import { Suspense } from "react"
import "../styles/global.css"
import { Toaster } from "@/components/ui/sonner"
import { RequireLoginModal } from "@/components/layout/require-login-modal"

export const metadata: Metadata = {
  title: "Social Community Platform",
  description: "A modern social media platform for community engagement",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans`}>
        <Suspense fallback={null}>
          <QueryProvider>
              {children}
              <Toaster />
              <RequireLoginModal />
          </QueryProvider>
        </Suspense>
      </body>
    </html>
  )
}
