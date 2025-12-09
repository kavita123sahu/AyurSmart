"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const nutritionData = [
  { day: "Mon", calories: 1850, protein: 95, carbs: 210, fat: 65 },
  { day: "Tue", calories: 2000, protein: 110, carbs: 230, fat: 72 },
  { day: "Wed", calories: 1950, protein: 100, carbs: 220, fat: 68 },
  { day: "Thu", calories: 2100, protein: 120, carbs: 240, fat: 75 },
  { day: "Fri", calories: 1900, protein: 105, carbs: 215, fat: 70 },
  { day: "Sat", calories: 2200, protein: 130, carbs: 250, fat: 80 },
  { day: "Sun", calories: 2000, protein: 110, carbs: 230, fat: 72 },
]

export function NutritionTracker() {
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Avg Calories</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-accent">2,000</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Avg Protein</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-accent">110g</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Avg Carbs</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-accent">230g</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Avg Fat</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-accent">72g</p>
          </CardContent>
        </Card>
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Nutrition Trend</CardTitle>
          <CardDescription>Monitor your nutrition macros over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={nutritionData}>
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
              <Line type="monotone" dataKey="calories" stroke="var(--chart-1)" dot={{ fill: "var(--chart-1)" }} />
              <Line type="monotone" dataKey="protein" stroke="var(--chart-2)" dot={{ fill: "var(--chart-2)" }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
