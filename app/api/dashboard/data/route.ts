import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Simulate API call with mock data
    const data = {
      stats: {
        heartRate: 72,
        steps: 8243,
        sleep: 7.5,
      },
      activities: [
        { id: 1, type: "meal", title: "Breakfast logged" },
        { id: 2, type: "workout", title: "Morning run completed" },
      ],
    }

    return NextResponse.json(data, { status: 200 })
  } catch (error) {
    console.error("[v0] Dashboard API error:", error)
    return NextResponse.json({ error: "Failed to fetch dashboard data" }, { status: 500 })
  }
}
