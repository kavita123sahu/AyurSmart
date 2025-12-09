import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { exerciseType, duration, distance, intensity, caloriesBurned } = body

    if (!exerciseType || !duration) {
      return NextResponse.json({ error: "Exercise type and duration are required" }, { status: 400 })
    }

    // Mock workout logging
    const workoutData = {
      id: Date.now().toString(),
      exerciseType,
      duration: Number.parseInt(duration),
      distance: distance ? Number.parseFloat(distance) : 0,
      intensity,
      caloriesBurned: caloriesBurned ? Number.parseInt(caloriesBurned) : 0,
      timestamp: new Date(),
    }

    return NextResponse.json(workoutData, { status: 201 })
  } catch (error) {
    console.error("[v0] Workout logging error:", error)
    return NextResponse.json({ error: "Failed to log workout" }, { status: 500 })
  }
}
