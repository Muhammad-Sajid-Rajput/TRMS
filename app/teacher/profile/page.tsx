import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RatingStars } from "@/components/ui/rating-stars"
import { Mail, Phone, Calendar, BookOpen, Award, Clock } from "lucide-react"
import { mockTeachers, mockRatings } from "@/lib/mock-data"

export default function TeacherProfilePage() {
  // Mock current teacher (in real app, get from auth context)
  const currentTeacher = mockTeachers[1] // Minerva McGonagall
  const teacherRatings = mockRatings.filter(
    (r) => r.teacherId === currentTeacher.id
  )

  const attendanceRecords = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    status: Math.random() > 0.1 ? "Present" : "Absent" as "Present" | "Absent",
  }))

  return (
    <div className="space-y-6 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-heading font-bold tracking-tight">
          My Profile
        </h2>
        <p className="text-muted-foreground">
          View your profile information and performance metrics
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1 shadow-sm">
          <CardHeader>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold">
                {currentTeacher.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <h3 className="text-xl font-heading font-semibold">
                  {currentTeacher.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {currentTeacher.department}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <RatingStars rating={currentTeacher.avgRating} size="lg" />
                <span className="text-lg font-bold">
                  {currentTeacher.avgRating.toFixed(1)}
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{currentTeacher.email}</span>
              </div>
              {currentTeacher.phone && (
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {currentTeacher.phone}
                  </span>
                </div>
              )}
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">
                  Joined: {new Date(currentTeacher.joinedDate).toLocaleDateString()}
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
                  {currentTeacher.attendance}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">Last 30 days</p>
              </CardContent>
            </Card>
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-sm font-medium">Total Ratings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold font-heading">
                  {currentTeacher.totalRatings}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Student reviews
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" /> Qualifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {currentTeacher.qualifications.map((qual, i) => (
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
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" /> Courses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {currentTeacher.courses.map((course, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center rounded-md bg-secondary px-3 py-1 text-sm font-medium"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" /> Workload
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Courses</span>
                  <span className="font-medium">{currentTeacher.courses.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Hours per Week</span>
                  <span className="font-medium">20</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Students</span>
                  <span className="font-medium">450</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Attendance History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {attendanceRecords.slice(-10).map((record, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between text-sm py-2 border-b border-border/50 last:border-0"
                  >
                    <span className="text-muted-foreground">
                      {new Date(record.date).toLocaleDateString()}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                        record.status === "Present"
                          ? "bg-green-500/10 text-green-700"
                          : "bg-red-500/10 text-red-700"
                      }`}
                    >
                      {record.status}
                    </span>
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

