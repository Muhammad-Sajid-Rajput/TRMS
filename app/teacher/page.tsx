import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { KPICard } from "@/components/ui/kpi-card"
import { LineChartWrapper } from "@/components/charts/line-chart"
import { RatingStars } from "@/components/ui/rating-stars"
import { Star, TrendingUp, Users, MessageSquare, BookOpen } from "lucide-react"
import { mockTeachers, mockRatings, mockRatingTrends } from "@/lib/mock-data"

export default function TeacherDashboard() {
  // Mock current teacher (in real app, get from auth context)
  const currentTeacher = mockTeachers[1] // Minerva McGonagall
  const teacherRatings = mockRatings.filter(
    (r) => r.teacherId === currentTeacher.id
  )

  const chartData = mockRatingTrends.map((trend) => ({
    name: trend.month,
    value: trend.rating,
  }))

  const totalCourses = currentTeacher.courses.length
  const attendancePercentage = currentTeacher.attendance

  return (
    <div className="space-y-6 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-heading font-bold tracking-tight">
          Welcome back, {currentTeacher.name.split(" ")[1]}
        </h2>
        <p className="text-muted-foreground">
          Detailed analytics and student feedback.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <KPICard
          title="Average Rating"
          value={currentTeacher.avgRating.toFixed(1)}
          description="Top 5% of department"
          icon={Star}
          className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20"
        />
        <KPICard
          title="Total Reviews"
          value={currentTeacher.totalRatings}
          description="+12 this semester"
          icon={MessageSquare}
        />
        <KPICard
          title="Attendance"
          value={`${attendancePercentage}%`}
          description="Last 30 days"
          icon={TrendingUp}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <KPICard
          title="Total Courses"
          value={totalCourses}
          description="Currently teaching"
          icon={BookOpen}
        />
        <KPICard
          title="Student Impact"
          value="450"
          description="Unique students taught"
          icon={Users}
        />
      </div>

      <LineChartWrapper
        data={chartData}
        title="Rating Trends"
        dataKey="value"
        height={300}
      />

      <div>
        <h3 className="text-xl font-heading font-semibold mb-4">
          Recent Feedback
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          {teacherRatings.slice(0, 4).map((rating) => (
            <Card
              key={rating.id}
              className="bg-card/50 hover:bg-card transition-colors duration-300 shadow-sm"
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-secondary" />
                    <span className="text-sm font-medium">
                      {rating.studentName}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <RatingStars rating={rating.rating} size="sm" />
                    <span className="text-sm font-bold">
                      {rating.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  "{rating.comment}"
                </p>
                <p className="text-xs text-muted-foreground mt-3">
                  {new Date(rating.date).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
