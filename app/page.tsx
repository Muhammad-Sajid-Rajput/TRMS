import Link from "next/link"
import { AmbientCanvas } from "@/components/canvas/AmbientCanvas"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, ArrowRight, ShieldCheck, BarChart3, Users } from "lucide-react"

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientCanvas />

      {/* Navigation for Landing */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-2 font-heading text-xl font-bold tracking-tight text-primary">
          <GraduationCap className="h-8 w-8" />
          <span>TRMS</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="ghost">Log In</Button>
          </Link>
          <Link href="/register">
            <Button>Get Started</Button>
          </Link>
        </div>
      </nav>

      <main className="relative z-10 mx-auto max-w-7xl px-6 pt-20 pb-32 md:px-12 md:pt-32">
        {/* Hero Section */}
        <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary backdrop-blur-sm">
            <span>v2.0 Now Available</span>
          </div>
          <h1 className="font-heading text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
            Academic Management, <br className="hidden md:block" />
            <span className="text-primary">Reimagined.</span>
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground sm:text-xl leading-relaxed">
            The premium platform for modern educational institutions. Manage teachers, track performance, and empower students with a calm, intelligent interface.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link href="/admin">
              <Button size="lg" className="w-full sm:w-auto gap-2">
                Admin Demo <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/teacher">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Teacher View
              </Button>
            </Link>
            <Link href="/student">
              <Button size="lg" variant="ghost" className="w-full sm:w-auto">
                Student Portal
              </Button>
            </Link>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="mt-32 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-colors">
            <CardHeader>
              <ShieldCheck className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Role-Based Security</CardTitle>
              <CardDescription>
                Granular access control for admins, teachers, and students.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-colors">
            <CardHeader>
              <BarChart3 className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Performance Analytics</CardTitle>
              <CardDescription>
                Real-time insights and beautiful data visualization.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-colors">
            <CardHeader>
              <Users className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Student Engagement</CardTitle>
              <CardDescription>
                Direct feedback loops and teacher discovery tools.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </main>
    </div>
  )
}
