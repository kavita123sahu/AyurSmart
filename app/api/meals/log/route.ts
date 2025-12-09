import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { items, calories, protein, carbs, fat, mealType } = body

    if (!items || !calories) {
      return NextResponse.json({ error: "Items and calories are required" }, { status: 400 })
    }

    // Mock meal logging
    const mealData = {
      id: Date.now().toString(),
      mealType,
      items,
      calories: Number.parseInt(calories),
      protein: Number.parseInt(protein) || 0,
      carbs: Number.parseInt(carbs) || 0,
      fat: Number.parseInt(fat) || 0,
      timestamp: new Date(),
    }

    return NextResponse.json(mealData, { status: 201 })
  } catch (error) {
    console.error("[v0] Meal logging error:", error)
    return NextResponse.json({ error: "Failed to log meal" }, { status: 500 })
  }
}
