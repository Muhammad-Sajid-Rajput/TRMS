import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { KPICard } from "@/components/ui/kpi-card"
import { LineChartWrapper } from "@/components/charts/line-chart"
import { RatingStars } from "@/components/ui/rating-stars"
import { Users, GraduationCap, Star, TrendingUp } from "lucide-react"
import { mockTeachers, mockRatings, mockRatingTrends } from "@/lib/mock-data"

export default function AdminDashboard() {
  const totalTeachers = mockTeachers.length
  const totalStudents = 2450
  const avgRating =
    mockTeachers.reduce((sum, t) => sum + t.avgRating, 0) / mockTeachers.length
  const totalRatings = mockRatings.length

  const chartData = mockRatingTrends.map((trend) => ({
    name: trend.month,
    value: trend.rating,
  }))

  const topTeachers = [...mockTeachers]
    .sort((a, b) => b.avgRating - a.avgRating)
    .slice(0, 3)

  const recentRatings = [...mockRatings]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5)

  return (
    <div className="space-y-6 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-heading font-bold tracking-tight">
          Dashboard Overview
        </h2>
        <p className="text-muted-foreground">
          Welcome back, Admin. Heres whats happening today.
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Teachers"
          value={totalTeachers}
          description="+4 from last month"
          icon={Users}
          trend={{ value: "+4 from last month", isPositive: true }}
        />
        <KPICard
          title="Total Students"
          value={totalStudents.toLocaleString()}
          description="+12% enrollment"
          icon={GraduationCap}
          trend={{ value: "+12% enrollment", isPositive: true }}
        />
        <KPICard
          title="Average Teacher Rating"
          value={avgRating.toFixed(1)}
          description={`Based on ${totalRatings} ratings`}
          icon={Star}
        />
        <KPICard
          title="Performance"
          value="98%"
          description="System uptime"
          icon={TrendingUp}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
          <LineChartWrapper
            data={chartData}
            title="Rating Trends"
            dataKey="value"
            height={300}
          />
        </div>
        <Card className="col-span-3 shadow-sm bg-muted/20">
          <CardHeader>
            <CardTitle>Top Rated Teachers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topTeachers.map((teacher, i) => (
                <div key={teacher.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">
                      #{i + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{teacher.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {teacher.department}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <RatingStars rating={teacher.avgRating} size="sm" />
                    <span className="text-sm font-bold ml-1">
                      {teacher.avgRating.toFixed(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Recent Ratings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentRatings.map((rating) => {
              const teacher = mockTeachers.find((t) => t.id === rating.teacherId)
              return (
                <div
                  key={rating.id}
                  className="flex items-center gap-4 border-b border-border/50 pb-4 last:border-0 last:pb-0"
                >
                  <div className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center">
                    <span className="text-xs font-medium">
                      {rating.studentName[0]}
                    </span>
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      New rating submitted
                    </p>
                    <p className="text-xs text-muted-foreground">
                      For {teacher?.name} by {rating.studentName}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <RatingStars rating={rating.rating} size="sm" />
                    <span className="text-xs text-muted-foreground">
                      {new Date(rating.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
