"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export function HeroSection() {
  const router = useRouter()

  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-4">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider">Welcome to AyuSmart</p>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">Your AI Health Companion</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transform your wellness journey with AI-powered health tracking, personalized meal plans, and 24/7
            telemedicine support
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:shadow-lg hover:scale-105 transition-all"
            onClick={() => router.push("/signup")}
          >
            Get Started Free
          </Button>
          <Button size="lg" variant="outline" onClick={() => router.push("/login")}>
            Sign In
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 pt-12 border-t border-border mt-12">
          <div>
            <p className="text-3xl font-bold">50K+</p>
            <p className="text-muted-foreground text-sm">Active Users</p>
          </div>
          <div>
            <p className="text-3xl font-bold">98%</p>
            <p className="text-muted-foreground text-sm">Satisfaction</p>
          </div>
          <div>
            <p className="text-3xl font-bold">24/7</p>
            <p className="text-muted-foreground text-sm">AI Support</p>
          </div>
        </div>
      </div>
    </section>
  )
}
