"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const activities = [
  { type: "meal", title: "Logged breakfast", time: "2 hours ago", icon: "🍽️" },
  { type: "workout", title: "Completed 5km run", time: "4 hours ago", icon: "💪" },
  { type: "doctor", title: "Doctor consultation completed", time: "1 day ago", icon: "👨‍⚕️" },
  { type: "sleep", title: "Sleep recorded: 7.5 hours", time: "1 day ago", icon: "😴" },
]

export function RecentActivity() {
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, idx) => (
            <div key={idx} className="flex items-center gap-4 pb-4 border-b border-border last:border-b-0">
              <span className="text-2xl">{activity.icon}</span>
              <div className="flex-1">
                <p className="font-medium">{activity.title}</p>
                <p className="text-sm text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
