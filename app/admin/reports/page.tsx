import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChartWrapper } from "@/components/charts/bar-chart"
import { Button } from "@/components/ui/button"
import { Download, FileText } from "lucide-react"
import { mockDepartmentStats, mockTeachers } from "@/lib/mock-data"

export default function ReportsPage() {
  const chartData = mockDepartmentStats.map((stat) => ({
    name: stat.department.length > 15
      ? stat.department.substring(0, 15) + "..."
      : stat.department,
    value: stat.avgRating,
  }))

  const attendanceData = mockTeachers.map((teacher) => ({
    name: teacher.name.split(" ").pop() || teacher.name,
    value: teacher.attendance,
  }))

  const totalTeachers = mockTeachers.length
  const activeTeachers = mockTeachers.filter((t) => t.status === "Active").length
  const totalStudents = mockDepartmentStats.reduce(
    (sum, stat) => sum + stat.studentCount,
    0
  )

  return (
    <div className="space-y-6 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-heading font-bold tracking-tight">
            Reports & Analytics
          </h2>
          <p className="text-muted-foreground">
            Comprehensive insights and performance metrics
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" /> Export PDF
          </Button>
          <Button variant="outline" className="gap-2">
            <FileText className="h-4 w-4" /> Export CSV
          </Button>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Teachers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-heading">{totalTeachers}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {activeTeachers} active
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-heading">
              {totalStudents.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Enrolled</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Departments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold font-heading">
              {mockDepartmentStats.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Active</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <BarChartWrapper
          data={chartData}
          title="Average Ratings by Department"
          dataKey="value"
          height={350}
        />
        <BarChartWrapper
          data={attendanceData}
          title="Teacher Attendance (%)"
          dataKey="value"
          height={350}
        />
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Department Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border/50">
                <tr>
                  <th className="h-12 px-4 text-left align-middle">Department</th>
                  <th className="h-12 px-4 text-left align-middle">Avg Rating</th>
                  <th className="h-12 px-4 text-left align-middle">Teachers</th>
                  <th className="h-12 px-4 text-left align-middle">Students</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {mockDepartmentStats.map((stat, i) => (
                  <tr key={i} className="hover:bg-muted/30 transition-colors">
                    <td className="p-4 font-medium">{stat.department}</td>
                    <td className="p-4">
                      <span className="font-medium">{stat.avgRating.toFixed(1)}</span>
                    </td>
                    <td className="p-4 text-muted-foreground">
                      {stat.teacherCount}
                    </td>
                    <td className="p-4 text-muted-foreground">
                      {stat.studentCount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

