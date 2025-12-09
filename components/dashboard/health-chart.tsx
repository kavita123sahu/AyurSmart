"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const chartData = [
  { day: "Mon", steps: 8000, calories: 2200, water: 8 },
  { day: "Tue", steps: 9500, calories: 2100, water: 7 },
  { day: "Wed", steps: 7200, calories: 2300, water: 9 },
  { day: "Thu", steps: 10000, calories: 2000, water: 8 },
  { day: "Fri", steps: 8500, calories: 2400, water: 6 },
  { day: "Sat", steps: 11000, calories: 2200, water: 10 },
  { day: "Sun", steps: 8243, calories: 2150, water: 8 },
]

export function HealthChart() {
  return (
    <Card className="lg:col-span-1">
      <CardHeader>
        <CardTitle>Weekly Activity</CardTitle>
        <CardDescription>Your health metrics this week</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="day" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Bar dataKey="steps" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
