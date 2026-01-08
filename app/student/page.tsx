"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Modal } from "@/components/ui/modal"
import { RatingStars } from "@/components/ui/rating-stars"
import { Search, BookOpen, CheckCircle2 } from "lucide-react"
import { mockTeachers, departments } from "@/lib/mock-data"
import type { Teacher } from "@/lib/types"

export default function StudentDashboard() {
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("All Departments")
  const [ratedTeachers, setRatedTeachers] = useState<Set<string>>(new Set())
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const filteredTeachers = mockTeachers.filter((teacher) => {
    const matchesSearch =
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.department.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDepartment =
      selectedDepartment === "All Departments" ||
      teacher.department === selectedDepartment
    return matchesSearch && matchesDepartment
  })

  const handleRateClick = (teacher: Teacher) => {
    if (ratedTeachers.has(teacher.id)) {
      return // Already rated, do nothing
    }
    setSelectedTeacher(teacher)
    setRating(0)
    setComment("")
  }

  const handleSubmitRating = () => {
    if (!selectedTeacher || rating === 0) return

    setIsSubmitting(true)
    // Mock submission
    setTimeout(() => {
      setRatedTeachers(new Set([...ratedTeachers, selectedTeacher.id]))
      setSelectedTeacher(null)
      setRating(0)
      setComment("")
      setIsSubmitting(false)
    }, 500)
  }

  return (
    <div className="space-y-6 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-heading font-bold tracking-tight">
          Find & Rate Teachers
        </h2>
        <p className="text-muted-foreground">
          Discover courses and share your feedback.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or department..."
            className="pl-10 h-11"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
          className="flex h-11 w-full sm:w-[200px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200"
        >
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTeachers.map((teacher) => {
          const isRated = ratedTeachers.has(teacher.id)
          return (
            <Card
              key={teacher.id}
              className="group hover:-translate-y-1 transition-all duration-300 hover:shadow-lg border-primary/10 shadow-sm"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                    {teacher.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-1 rounded-md text-yellow-600 text-xs font-bold ring-1 ring-inset ring-yellow-500/20">
                    <RatingStars rating={teacher.avgRating} size="sm" />
                    <span className="ml-1">{teacher.avgRating.toFixed(1)}</span>
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="font-heading font-semibold text-lg">
                    {teacher.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen className="h-3 w-3" />
                    {teacher.department}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  Expert in {teacher.department}. Known for engaging lectures
                  and detailed feedback.
                </p>
                {isRated && (
                  <div className="mt-3 flex items-center gap-2 text-sm text-green-600">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>You've rated this teacher</span>
                  </div>
                )}
              </CardContent>
              <CardFooter className="pt-0">
                <Button
                  onClick={() => handleRateClick(teacher)}
                  disabled={isRated}
                  className="w-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isRated ? "Already Rated" : "Rate Teacher"}
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>

      <Modal
        isOpen={!!selectedTeacher}
        onClose={() => {
          setSelectedTeacher(null)
          setRating(0)
          setComment("")
        }}
        title={`Rate ${selectedTeacher?.name}`}
        description="Share your experience with this instructor. Your feedback helps others."
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedTeacher(null)
                setRating(0)
                setComment("")
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmitRating}
              disabled={rating === 0 || isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Review"}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="flex justify-center py-4">
            <RatingStars
              rating={rating}
              maxRating={5}
              size="lg"
              interactive
              onRatingChange={setRating}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="feedback" className="text-sm font-medium">
              Feedback
            </label>
            <textarea
              id="feedback"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Write your review here..."
            />
          </div>
        </div>
      </Modal>
    </div>
  )
}
