import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RatingStars } from "@/components/ui/rating-stars"
import { mockTeachers, mockRatings } from "@/lib/mock-data"

export default function StudentRatingsPage() {
  // Mock: Get ratings submitted by current student
  const myRatings = mockRatings.slice(0, 3).map((rating) => {
    const teacher = mockTeachers.find((t) => t.id === rating.teacherId)
    return { ...rating, teacher }
  })

  return (
    <div className="space-y-6 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-heading font-bold tracking-tight">
          My Ratings
        </h2>
        <p className="text-muted-foreground">
          View and manage your teacher ratings
        </p>
      </div>

      <div className="space-y-4">
        {myRatings.length > 0 ? (
          myRatings.map((rating) => (
            <Card key={rating.id} className="shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">
                      {rating.teacher?.name}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {rating.teacher?.department}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <RatingStars rating={rating.rating} size="md" />
                    <span className="text-lg font-bold">
                      {rating.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {rating.comment}
                </p>
                <p className="text-xs text-muted-foreground mt-3">
                  Rated on {new Date(rating.date).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="shadow-sm">
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">
                You haven't rated any teachers yet.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

