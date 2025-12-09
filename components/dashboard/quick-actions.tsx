"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const actions = [
  { label: "Log Meal", icon: "🍽️", href: "/meals/log" },
  { label: "Book Doctor", icon: "👨‍⚕️", href: "/telemedicine/book" },
  { label: "Log Workout", icon: "💪", href: "/workouts/log" },
  { label: "Check Symptoms", icon: "🔍", href: "/ai-assistant" },
]

export function QuickActions() {
  return (
    <Card className="lg:col-span-1">
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.map((action) => (
          <Link key={action.label} href={action.href} className="block">
            <Button variant="outline" className="w-full justify-start gap-2 card-hover bg-transparent">
              <span className="text-xl">{action.icon}</span>
              {action.label}
            </Button>
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}
