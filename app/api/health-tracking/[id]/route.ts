import { NextResponse } from "next/server"

const healthRecords: Record<string, any[]> = {
  "1": [
    { id: "1", date: "2025-01-08", heartRate: 72, steps: 8243, sleep: 7.5, weight: 70 },
    { id: "2", date: "2025-01-07", heartRate: 68, steps: 9142, sleep: 8, weight: 69.8 },
  ],
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const authHeader = request.headers.get("Authorization")
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const body = await request.json()
    const userId = "1"

    const records = healthRecords[userId] || []
    const index = records.findIndex((r) => r.id === id)

    if (index === -1) {
      return NextResponse.json({ error: "Record not found" }, { status: 404 })
    }

    records[index] = { ...records[index], ...body }
    return NextResponse.json(records[index], { status: 200 })
  } catch (error) {
    console.error("[v0] Update health record error:", error)
    return NextResponse.json({ error: "Failed to update health record" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const authHeader = request.headers.get("Authorization")
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const userId = "1"

    if (!healthRecords[userId]) {
      healthRecords[userId] = []
    }

    healthRecords[userId] = healthRecords[userId].filter((r) => r.id !== id)
    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error("[v0] Delete health record error:", error)
    return NextResponse.json({ error: "Failed to delete health record" }, { status: 500 })
  }
}
