import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { specialization, appointmentDate, appointmentTime, symptoms } = body

    if (!specialization || !appointmentDate || !appointmentTime) {
      return NextResponse.json({ error: "Specialization, date, and time are required" }, { status: 400 })
    }

    const appointment = {
      id: Date.now().toString(),
      specialization,
      appointmentDate,
      appointmentTime,
      symptoms,
      status: "confirmed",
      videoLink: `https://videocall.ayusmart.com/${Date.now()}`,
      createdAt: new Date(),
    }

    return NextResponse.json(appointment, { status: 201 })
  } catch (error) {
    console.error("[v0] Appointment booking error:", error)
    return NextResponse.json({ error: "Failed to book appointment" }, { status: 500 })
  }
}
