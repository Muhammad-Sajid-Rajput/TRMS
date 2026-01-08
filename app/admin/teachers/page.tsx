import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Search, Plus, MoreHorizontal, Mail, Phone, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

export default function TeachersPage() {
    const teachers = [
        { id: 1, name: "Dr. Albus Dumbledore", department: "Headmaster", email: "albus@hogwarts.edu", rating: 4.9, status: "Active" },
        { id: 2, name: "Minerva McGonagall", department: "Transfiguration", email: "minerva@hogwarts.edu", rating: 4.8, status: "Active" },
        { id: 3, name: "Severus Snape", department: "Potions", email: "severus@hogwarts.edu", rating: 4.2, status: "On Leave" },
        { id: 4, name: "Rubeus Hagrid", department: "Care of Magical Creatures", email: "hagrid@hogwarts.edu", rating: 4.7, status: "Active" },
        { id: 5, name: "Filius Flitwick", department: "Charms", email: "filius@hogwarts.edu", rating: 4.6, status: "Active" },
    ]

    return (
        <div className="space-y-6 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-3xl font-heading font-bold tracking-tight">Teachers</h2>
                    <p className="text-muted-foreground">Manage faculty members and view performance.</p>
                </div>
                <Button className="gap-2 shadow-lg hover:shadow-xl transition-all">
                    <Plus className="h-4 w-4" /> Add Teacher
                </Button>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1 md:max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search teachers..." className="pl-9" />
                </div>
                {/* Adds filter dropdowns here ideally */}
            </div>

            <div className="rounded-lg border bg-card shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border/50">
                            <tr>
                                <th className="h-12 px-4 align-middle">Name</th>
                                <th className="h-12 px-4 align-middle">Department</th>
                                <th className="h-12 px-4 align-middle">Contact</th>
                                <th className="h-12 px-4 align-middle">Rating</th>
                                <th className="h-12 px-4 align-middle">Status</th>
                                <th className="h-12 px-4 align-middle text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50">
                            {teachers.map((teacher) => (
                                <tr
                                    key={teacher.id}
                                    className="group hover:bg-muted/30 transition-colors duration-200"
                                >
                                    <td className="p-4 align-middle font-medium text-foreground">
                                        <div className="flex items-center gap-3">
                                            <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                                                {teacher.name.split(" ").map(n => n[0]).join("")}
                                            </div>
                                            {teacher.name}
                                        </div>
                                    </td>
                                    <td className="p-4 align-middle text-muted-foreground">{teacher.department}</td>
                                    <td className="p-4 align-middle">
                                        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                                            <span className="flex items-center gap-1"><Mail className="h-3 w-3" /> {teacher.email}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 align-middle">
                                        <span className="inline-flex items-center rounded-md bg-yellow-500/10 px-2 py-1 text-xs font-medium text-yellow-600 ring-1 ring-inset ring-yellow-500/20">
                                            ★ {teacher.rating}
                                        </span>
                                    </td>
                                    <td className="p-4 align-middle">
                                        <span className={cn(
                                            "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset",
                                            teacher.status === "Active" ? "bg-green-500/10 text-green-700 ring-green-600/20" : "bg-yellow-500/10 text-yellow-700 ring-yellow-600/20"
                                        )}>
                                            {teacher.status}
                                        </span>
                                    </td>
                                    <td className="p-4 align-middle text-right">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
