import { NextResponse } from "next/server"

// In-memory storage for health records
const healthRecords: Record<string, any[]> = {
  "1": [
    { id: "1", date: "2025-01-08", heartRate: 72, steps: 8243, sleep: 7.5, weight: 70 },
    { id: "2", date: "2025-01-07", heartRate: 68, steps: 9142, sleep: 8, weight: 69.8 },
  ],
}

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get("Authorization")
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const userId = "1"
    const records = healthRecords[userId] || []

    return NextResponse.json(records, { status: 200 })
  } catch (error) {
    console.error("[v0] Get health records error:", error)
    return NextResponse.json({ error: "Failed to fetch health records" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("Authorization")
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const userId = "1"

    if (!healthRecords[userId]) {
      healthRecords[userId] = []
    }

    const newRecord = {
      id: Date.now().toString(),
      date: new Date().toISOString().split("T")[0],
      ...body,
    }

    healthRecords[userId].push(newRecord)

    return NextResponse.json(newRecord, { status: 201 })
  } catch (error) {
    console.error("[v0] Create health record error:", error)
    return NextResponse.json({ error: "Failed to create health record" }, { status: 500 })
  }
}
