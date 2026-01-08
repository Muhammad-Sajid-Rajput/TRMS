import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, GraduationCap, Star, TrendingUp } from "lucide-react"

export default function AdminDashboard() {
    return (
        <div className="space-y-6 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-heading font-bold tracking-tight">Dashboard Overview</h2>
                <p className="text-muted-foreground">Welcome back, Admin. Here's what's happening today.</p>
            </div>

            {/* KPI Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <Card className="shadow-none border-primary/10 bg-primary/5">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium font-sans">Total Teachers</CardTitle>
                        <Users className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-heading">128</div>
                        <p className="text-xs text-muted-foreground">+4 from last month</p>
                    </CardContent>
                </Card>
                <Card className="shadow-none">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium font-sans">Total Students</CardTitle>
                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-heading">2,450</div>
                        <p className="text-xs text-muted-foreground">+12% enrollment</p>
                    </CardContent>
                </Card>
                <Card className="shadow-none">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium font-sans">Avg. Rating</CardTitle>
                        <Star className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-heading">4.6</div>
                        <p className="text-xs text-muted-foreground">Based on 12,000 ratings</p>
                    </CardContent>
                </Card>
                <Card className="shadow-none">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium font-sans">Performance</CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-heading">98%</div>
                        <p className="text-xs text-muted-foreground">System uptime</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 shadow-sm">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="flex items-center gap-4 border-b border-border/50 pb-4 last:border-0 last:pb-0">
                                    <div className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center">
                                        <span className="text-xs font-medium">U{i}</span>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium leading-none">New rating submitted</p>
                                        <p className="text-xs text-muted-foreground">For Dr. Smith by Student #{200 + i}</p>
                                    </div>
                                    <div className="ml-auto text-xs text-muted-foreground">2m ago</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
                <Card className="col-span-3 shadow-sm bg-muted/20">
                    <CardHeader>
                        <CardTitle>Top Rated Teachers</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {/* Simple list for now */}
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">
                                            #{i}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Prof. Albus {i}</p>
                                            <p className="text-xs text-muted-foreground">Computer Science</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                                        <span className="text-sm font-bold">4.9</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
