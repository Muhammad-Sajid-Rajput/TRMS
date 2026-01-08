import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChartWrapper } from "@/components/charts/line-chart"
import { RatingStars } from "@/components/ui/rating-stars"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Mail, Phone, Calendar, BookOpen } from "lucide-react"
import Link from "next/link"
import { mockTeachers, mockRatings, mockRatingTrends } from "@/lib/mock-data"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function TeacherProfilePage({ params }: PageProps) {
  const { id } = await params
  const teacher = mockTeachers.find((t) => t.id === id)

  if (!teacher) {
    notFound()
  }

  const teacherRatings = mockRatings.filter((r) => r.teacherId === teacher.id)
  const chartData = mockRatingTrends.map((trend) => ({
    name: trend.month,
    value: trend.rating,
  }))

  // TypeScript guard - teacher is guaranteed to exist due to notFound() above
  if (!teacher) return null

  const attendanceRecords = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    status: Math.random() > 0.1 ? "Present" : "Absent" as "Present" | "Absent",
  }))

  const attendancePercentage = Math.round(
    (attendanceRecords.filter((r) => r.status === "Present").length /
      attendanceRecords.length) *
      100
  )

  return (
    <div className="space-y-6 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4">
        <Link href="/admin/teachers">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-heading font-bold tracking-tight">
            Teacher Profile
          </h2>
          <p className="text-muted-foreground">View detailed information and performance</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1 shadow-sm">
          <CardHeader>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold">
                {teacher.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <h3 className="text-xl font-heading font-semibold">
                  {teacher.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {teacher.department}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <RatingStars rating={teacher.avgRating} size="lg" />
                <span className="text-lg font-bold">
                  {teacher.avgRating.toFixed(1)}
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{teacher.email}</span>
              </div>
              {teacher.phone && (
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{teacher.phone}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">
                  Joined: {new Date(teacher.joinedDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Status:</span>
                <span
                  className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                    teacher.status === "Active"
                      ? "bg-green-500/10 text-green-700 ring-green-600/20"
                      : teacher.status === "On Leave"
                      ? "bg-yellow-500/10 text-yellow-700 ring-yellow-600/20"
                      : "bg-red-500/10 text-red-700 ring-red-600/20"
                  }`}
                >
                  {teacher.status}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-sm font-medium">Attendance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold font-heading">
                  {attendancePercentage}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Last 30 days
                </p>
              </CardContent>
            </Card>
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-sm font-medium">Total Ratings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold font-heading">
                  {teacher.totalRatings}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Student reviews
                </p>
              </CardContent>
            </Card>
          </div>

          <LineChartWrapper
            data={chartData}
            title="Rating Trends"
            dataKey="value"
            height={250}
          />

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Qualifications</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {teacher.qualifications.map((qual, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {qual}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {teacher.courses.map((course, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center rounded-md bg-secondary px-3 py-1 text-sm font-medium"
                  >
                    <BookOpen className="h-3 w-3 mr-1" />
                    {course}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Recent Student Feedback</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teacherRatings.slice(0, 5).map((rating) => (
                  <div
                    key={rating.id}
                    className="border-b border-border/50 pb-4 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-secondary" />
                        <span className="text-sm font-medium">
                          {rating.studentName}
                        </span>
                      </div>
                      <RatingStars rating={rating.rating} size="sm" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {rating.comment}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(rating.date).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

