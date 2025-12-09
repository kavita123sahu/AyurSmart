"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const stats = [
  { label: "Heart Rate", value: "72 bpm", trend: "↓ 5%", status: "normal" },
  { label: "Steps Today", value: "8,243", trend: "↑ 12%", status: "good" },
  { label: "Sleep Quality", value: "7.5h", trend: "↑ 8%", status: "good" },
]

export function HealthStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:col-span-2">
      {stats.map((stat) => (
        <Card key={stat.label} className="card-hover">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-3xl font-bold">{stat.value}</p>
            <p
              className={`text-sm ${
                stat.status === "normal"
                  ? "text-muted-foreground"
                  : stat.status === "good"
                    ? "text-accent"
                    : "text-destructive"
              }`}
            >
              {stat.trend}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
