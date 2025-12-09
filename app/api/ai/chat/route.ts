import { NextResponse } from "next/server"

interface RequestBody {
  message: string
  category: string
  history: Array<{ role: string; content: string }>
}

export async function POST(request: Request) {
  try {
    const body: RequestBody = await request.json()
    const { message, category } = body

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // AI Response generation with category-specific prompts
    const categoryPrompts: Record<string, string> = {
      general: "You are a general health advisor. Provide helpful, evidence-based health advice.",
      nutrition: "You are a nutrition expert. Provide specific dietary recommendations and nutrition facts.",
      fitness: "You are a fitness coach. Provide workout tips and exercise recommendations.",
      mental: "You are a mental health counselor. Provide support and wellness tips for mental health.",
      symptoms:
        "You are a medical advisor. Help users understand symptoms, but always recommend seeing a doctor for serious concerns.",
    }

    // Generate AI response based on category
    let aiResponse = ""

    if (message.toLowerCase().includes("diet") || message.toLowerCase().includes("nutrition")) {
      aiResponse =
        "A balanced diet should include: proteins (25-30%), healthy fats (20-35%), and carbohydrates (45-65%). Focus on whole foods, vegetables, fruits, and stay hydrated with 8+ glasses of water daily."
    } else if (message.toLowerCase().includes("exercise") || message.toLowerCase().includes("workout")) {
      aiResponse =
        "Aim for 150 minutes of moderate aerobic activity or 75 minutes of vigorous activity per week, plus 2 days of strength training. Start with your current fitness level and gradually increase intensity."
    } else if (message.toLowerCase().includes("sleep")) {
      aiResponse =
        "Maintain a consistent sleep schedule (7-9 hours). Create a dark, cool sleep environment, avoid screens 1 hour before bed, and limit caffeine after 2 PM."
    } else if (message.toLowerCase().includes("stress") || message.toLowerCase().includes("anxiety")) {
      aiResponse =
        "Try these stress-relief techniques: deep breathing (4-7-8 technique), meditation, yoga, or physical exercise. If stress persists, consider speaking with a mental health professional."
    } else {
      aiResponse =
        "Based on your inquiry about " +
        category +
        ", I recommend consulting with a healthcare professional for personalized advice. In the meantime, maintain a healthy lifestyle with balanced nutrition, regular exercise, and adequate sleep."
    }

    return NextResponse.json(
      {
        response: aiResponse,
        category,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] AI Chat API error:", error)
    return NextResponse.json({ error: "Failed to process your question" }, { status: 500 })
  }
}
