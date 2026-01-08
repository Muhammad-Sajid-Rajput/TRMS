import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, TrendingUp, Users, MessageSquare } from "lucide-react"

export default function TeacherDashboard() {
    return (
        <div className="space-y-6 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-heading font-bold tracking-tight">My Performance</h2>
                <p className="text-muted-foreground">Detailed analytics and student feedback.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Overall Rating</CardTitle>
                        <Star className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold font-heading text-primary">4.8</div>
                        <p className="text-xs text-muted-foreground mt-1">Top 5% of department</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-heading">156</div>
                        <p className="text-xs text-muted-foreground">+12 this semester</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Student Impact</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold font-heading">450</div>
                        <p className="text-xs text-muted-foreground">Unique students taught</p>
                    </CardContent>
                </Card>
            </div>

            <h3 className="text-xl font-heading font-semibold mt-8">Recent Feedback</h3>
            <div className="grid gap-4 md:grid-cols-2">
                {[1, 2, 3, 4].map((i) => (
                    <Card key={i} className="bg-card/50 hover:bg-card transition-colors duration-300">
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="h-6 w-6 rounded-full bg-secondary"></div>
                                    <span className="text-sm font-medium">Anonymous Student</span>
                                </div>
                                <div className="flex items-center">
                                    <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                                    <span className="text-sm ml-1 font-bold">5.0</span>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                "The course material was very challenging but the explanations were crystal clear. I really appreciated the extra time spent on the practical examples."
                            </p>
                            <p className="text-xs text-muted-foreground mt-3">2 days ago</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
