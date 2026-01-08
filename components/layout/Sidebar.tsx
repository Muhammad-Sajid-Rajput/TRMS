"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    Star,
    Settings,
    LogOut,
    BookOpen,
    BarChart3,
} from "lucide-react"

const sidebarItems = {
    admin: [
        { label: "Overview", href: "/admin", icon: LayoutDashboard },
        { label: "Teachers", href: "/admin/teachers", icon: Users },
        { label: "Reports", href: "/admin/reports", icon: BarChart3 },
        { label: "Settings", href: "/admin/settings", icon: Settings },
    ],
    teacher: [
        { label: "Performance", href: "/teacher", icon: LayoutDashboard },
        { label: "My Profile", href: "/teacher/profile", icon: Users },
    ],
    student: [
        { label: "Find Teachers", href: "/student", icon: BookOpen },
        { label: "My Ratings", href: "/student/ratings", icon: Star },
    ],
}

export function Sidebar() {
    const pathname = usePathname()

    let role: "admin" | "teacher" | "student" | null = null
    if (pathname.startsWith("/admin")) role = "admin"
    else if (pathname.startsWith("/teacher")) role = "teacher"
    else if (pathname.startsWith("/student")) role = "student"

    if (!role) return null

    const items = sidebarItems[role]

    return (
        <motion.aside
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-border bg-card/50 backdrop-blur-xl md:block"
        >
            <div className="flex h-full flex-col">
                <div className="flex h-16 items-center px-6 border-b border-border/50">
                    <Link href="/" className="flex items-center gap-2 font-heading text-xl font-bold tracking-tight text-primary">
                        <GraduationCap className="h-6 w-6" />
                        <span>TRMS</span>
                    </Link>
                </div>

                <nav className="flex-1 space-y-1 px-3 py-6">
                    {items.map((item) => {
                        const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
                        const Icon = item.icon

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all duration-200",
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                            >
                                <Icon
                                    className={cn(
                                        "h-5 w-5 transition-colors",
                                        isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                                    )}
                                />
                                {item.label}
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active"
                                        className="absolute left-0 h-8 w-1 bg-primary rounded-r-md"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                    />
                                )}
                            </Link>
                        )
                    })}
                </nav>

                <div className="border-t border-border/50 p-4">
                    <button className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive">
                        <LogOut className="h-5 w-5" />
                        Sign Out
                    </button>
                </div>
            </div>
        </motion.aside>
    )
}
