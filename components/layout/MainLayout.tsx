"use client"

import { usePathname } from "next/navigation"
import { Sidebar } from "./Sidebar"
import { TopNav } from "./TopNav"
import { cn } from "@/lib/utils"

export function MainLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const isDashboard = pathname.startsWith("/admin") || pathname.startsWith("/teacher") || pathname.startsWith("/student")

    return (
        <div className="flex min-h-screen flex-col">
            {/* Sidebar only on dashboard pages */}
            <Sidebar />

            {/* TopNav only on dashboard pages (handled inside TopNav too) */}
            <TopNav />

            {/* Main Content Area */}
            {/* If dashboard, add left margin for sidebar on desktop */}
            <main
                className={cn(
                    "flex-1 transition-all duration-300",
                    isDashboard ? "md:pl-64" : ""
                )}
            >
                {children}
            </main>
        </div>
    )
}
