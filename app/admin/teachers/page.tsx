"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { RatingStars } from "@/components/ui/rating-stars"
import { Search, Plus, MoreHorizontal, Mail, Eye, Edit, Ban } from "lucide-react"
import { cn } from "@/lib/utils"
import { mockTeachers, departments } from "@/lib/mock-data"
import type { Teacher } from "@/lib/types"

export default function TeachersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("All Departments")

  const filteredTeachers: Teacher[] = mockTeachers.filter((teacher) => {
    const matchesSearch =
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDepartment =
      selectedDepartment === "All Departments" ||
      teacher.department === selectedDepartment
    return matchesSearch && matchesDepartment
  })

  return (
    <div className="space-y-6 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <CardHeader className="p-0">
          <CardTitle className="text-3xl font-heading font-bold tracking-tight">
            Teachers
          </CardTitle>
          <p className="text-muted-foreground">
            Manage faculty members and view performance.
          </p>
        </CardHeader>
        <Button className="gap-2 shadow-sm hover:shadow-md transition-all">
          <Plus className="h-4 w-4" /> Add Teacher
        </Button>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 md:max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search teachers..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
          className="flex h-10 w-full sm:w-50 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
        >
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block rounded-lg border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border/50">
              <tr>
                <th className="h-12 px-4 align-middle">Name</th>
                <th className="h-12 px-4 align-middle">Department</th>
                <th className="h-12 px-4 align-middle">Contact</th>
                <th className="h-12 px-4 align-middle">Avg Rating</th>
                <th className="h-12 px-4 align-middle">Status</th>
                <th className="h-12 px-4 align-middle text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filteredTeachers.map((teacher) => (
                <tr
                  key={teacher.id}
                  className="group hover:bg-muted/30 transition-colors duration-200"
                >
                  <td className="p-4 align-middle font-medium text-foreground">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                        {teacher.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      {teacher.name}
                    </div>
                  </td>
                  <td className="p-4 align-middle text-muted-foreground">
                    {teacher.department}
                  </td>
                  <td className="p-4 align-middle">
                    <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Mail className="h-3 w-3" /> {teacher.email}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 align-middle">
                    <div className="flex items-center gap-1">
                      <RatingStars rating={teacher.avgRating} size="sm" />
                      <span className="text-sm font-medium">
                        {teacher.avgRating.toFixed(1)}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 align-middle">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset",
                        teacher.status === "Active"
                          ? "bg-green-500/10 text-green-700 ring-green-600/20"
                          : teacher.status === "On Leave"
                          ? "bg-yellow-500/10 text-yellow-700 ring-yellow-600/20"
                          : "bg-red-500/10 text-red-700 ring-red-600/20"
                      )}
                    >
                      {teacher.status}
                    </span>
                  </td>
                  <td className="p-4 align-middle text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                      <Link href={`/admin/teachers/${teacher.id}`}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Ban className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {filteredTeachers.map((teacher) => (
          <Card key={teacher.id} className="shadow-sm">
            <CardHeader className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-bold">
                    {teacher.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <h3 className="font-medium">{teacher.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {teacher.department}
                    </p>
                  </div>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset",
                    teacher.status === "Active"
                      ? "bg-green-500/10 text-green-700 ring-green-600/20"
                      : teacher.status === "On Leave"
                      ? "bg-yellow-500/10 text-yellow-700 ring-yellow-600/20"
                      : "bg-red-500/10 text-red-700 ring-red-600/20"
                  )}
                >
                  {teacher.status}
                </span>
              </div>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  {teacher.email}
                </div>
                <div className="flex items-center gap-2">
                  <RatingStars rating={teacher.avgRating} size="sm" />
                  <span className="font-medium">
                    {teacher.avgRating.toFixed(1)}
                  </span>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Link href={`/admin/teachers/${teacher.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">
                    <Eye className="h-4 w-4 mr-2" /> View
                  </Button>
                </Link>
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="h-4 w-4 mr-2" /> Edit
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
