import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    // Mock payment method addition
    const paymentMethod = {
      id: Date.now().toString(),
      type: "card",
      last4: "4242",
      brand: "Visa",
      expiryMonth: 12,
      expiryYear: 2026,
      isDefault: false,
      createdAt: new Date(),
    }

    return NextResponse.json(paymentMethod, { status: 201 })
  } catch (error) {
    console.error("[v0] Payment method error:", error)
    return NextResponse.json({ error: "Failed to add payment method" }, { status: 500 })
  }
}
