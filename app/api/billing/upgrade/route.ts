import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { planId } = body

    if (!planId) {
      return NextResponse.json({ error: "Plan ID is required" }, { status: 400 })
    }

    // Mock upgrade process
    const upgrade = {
      id: Date.now().toString(),
      planId,
      status: "success",
      message: "Plan upgraded successfully",
      effectiveDate: new Date(),
      nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    }

    return NextResponse.json(upgrade, { status: 200 })
  } catch (error) {
    console.error("[v0] Upgrade error:", error)
    return NextResponse.json({ error: "Failed to upgrade plan" }, { status: 500 })
  }
}
