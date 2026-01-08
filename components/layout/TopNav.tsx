"use client"

import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Bell, Menu, Search, User } from "lucide-react"

export function TopNav() {
    const pathname = usePathname()

    // Don't show on landing page usually, but for consistency let's see.
    // Actually, usually TopNav is inside the layout for dashboard.
    if (pathname === "/") return null

    // Format title from pathname
    const title = pathname.split("/").pop()?.split("-").join(" ") || "Dashboard"
    const formattedTitle = title.charAt(0).toUpperCase() + title.slice(1)

    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="sticky top-0 z-30 flex h-16 items-center border-b border-border/50 bg-background/80 px-6 backdrop-blur-xl md:ml-64"
        >
            <div className="flex flex-1 items-center justify-between">
                <div className="flex items-center gap-4">
                    <button className="md:hidden">
                        <Menu className="h-6 w-6 text-muted-foreground" />
                    </button>
                    <h1 className="text-lg font-semibold font-heading text-foreground">{formattedTitle}</h1>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative hidden md:block">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="h-9 w-64 rounded-md border border-input bg-transparent pl-9 text-sm outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                    </div>

                    <button className="relative rounded-full p-2 hover:bg-muted transition-colors">
                        <Bell className="h-5 w-5 text-muted-foreground" />
                        <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive ring-2 ring-background" />
                    </button>

                    <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium text-sm">
                        <User className="h-4 w-4" />
                    </div>
                </div>
            </div>
        </motion.header>
    )
}
