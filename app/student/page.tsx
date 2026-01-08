"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, Star, BookOpen, X } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

export default function StudentDashboard() {
    const [selectedTeacher, setSelectedTeacher] = useState<any>(null)

    const teachers = [
        { id: 1, name: "Dr. Albus", subject: "Computer Science", rating: 4.9, reviews: 120 },
        { id: 2, name: "Prof. McGonagall", subject: "Mathematics", rating: 4.8, reviews: 98 },
        { id: 3, name: "Prof. Snape", subject: "Chemistry", rating: 4.2, reviews: 45 },
        { id: 4, name: "Prof. Sprout", subject: "Biology", rating: 4.7, reviews: 76 },
        { id: 5, name: "Prof. Flitwick", subject: "Physics", rating: 4.6, reviews: 88 },
        { id: 6, name: "Prof. Binns", subject: "History", rating: 3.5, reviews: 20 },
    ]

    return (
        <div className="space-y-6 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-heading font-bold tracking-tight">Find & Rate Teachers</h2>
                <p className="text-muted-foreground">Discover courses and share your feedback.</p>
            </div>

            <div className="flex items-center gap-4 max-w-xl">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search by name or subject..." className="pl-10 h-11" />
                </div>
                <Button className="h-11">Search</Button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {teachers.map((teacher) => (
                    <Card key={teacher.id} className="group hover:-translate-y-1 transition-all duration-300 hover:shadow-lg border-primary/10">
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                                    {teacher.name[0]}
                                </div>
                                <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-1 rounded-md text-yellow-600 text-xs font-bold ring-1 ring-inset ring-yellow-500/20">
                                    <Star className="h-3 w-3 fill-yellow-500" /> {teacher.rating}
                                </div>
                            </div>
                            <div className="mt-4">
                                <h3 className="font-heading font-semibold text-lg">{teacher.name}</h3>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <BookOpen className="h-3 w-3" />
                                    {teacher.subject}
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                                Expert in {teacher.subject}. Known for engaging lectures and detailed feedback.
                            </p>
                        </CardContent>
                        <CardFooter className="pt-0">
                            <Button
                                onClick={() => setSelectedTeacher(teacher)}
                                className="w-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground">
                                Rate Teacher
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <AnimatePresence>
                {selectedTeacher && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedTeacher(null)}
                            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="fixed left-[50%] top-[50%] z-50 w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-card p-6 shadow-lg duration-200 sm:rounded-lg"
                        >
                            <div className="flex flex-col space-y-2 text-center sm:text-left">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-semibold font-heading">Rate {selectedTeacher.name}</h2>
                                    <Button variant="ghost" size="icon" onClick={() => setSelectedTeacher(null)}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Share your experience with this instructor. Your feedback helps others.
                                </p>
                            </div>

                            <div className="grid gap-4 py-4">
                                <div className="flex justify-center gap-2 py-4">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button key={star} className="p-1 hover:scale-110 transition-transform">
                                            <Star className="h-8 w-8 text-muted-foreground hover:text-yellow-500 hover:fill-yellow-500 transition-colors" />
                                        </button>
                                    ))}
                                </div>
                                <div className="grid gap-2">
                                    <label htmlFor="feedback" className="text-sm font-medium">Feedback</label>
                                    <textarea
                                        id="feedback"
                                        className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="Write your review here..."
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2">
                                <Button variant="outline" onClick={() => setSelectedTeacher(null)}>Cancel</Button>
                                <Button onClick={() => setSelectedTeacher(null)}>Submit Review</Button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    )
}
