import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { doctorId, date, time, consultationType, symptoms } = body

    if (!doctorId || !date || !time) {
      return NextResponse.json({ error: "Doctor, date, and time are required" }, { status: 400 })
    }

    // Mock appointment booking
    const appointment = {
      id: Date.now().toString(),
      doctorId,
      date,
      time,
      consultationType,
      symptoms,
      status: "confirmed",
      link: `https://videocall.ayusmart.com/${Date.now()}`,
      createdAt: new Date(),
    }

    return NextResponse.json(appointment, { status: 201 })
  } catch (error) {
    console.error("[v0] Booking error:", error)
    return NextResponse.json({ error: "Failed to book appointment" }, { status: 500 })
  }
}
