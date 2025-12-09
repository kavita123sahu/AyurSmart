"use client"

import { useState } from "react"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { AIChat } from "@/components/ai/ai-chat"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function AIAssistantPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("general")

  const categories = [
    { id: "general", label: "General Health", icon: "🏥" },
    { id: "nutrition", label: "Nutrition", icon: "🥗" },
    { id: "fitness", label: "Fitness", icon: "💪" },
    { id: "mental", label: "Mental Health", icon: "🧠" },
    { id: "symptoms", label: "Symptoms", icon: "🔍" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold">AI Health Assistant</h1>
            <p className="text-muted-foreground">Get personalized health insights and recommendations</p>
          </div>

          {/* Category Selector */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                className={selectedCategory === category.id ? "bg-gradient-to-r from-primary to-secondary" : ""}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="mr-2">{category.icon}</span>
                {category.label}
              </Button>
            ))}
          </div>

          {/* Chat Interface */}
          <AIChat category={selectedCategory} />

          {/* FAQ Section */}
          <Card className="bg-card/50">
            <CardHeader>
              <CardTitle>Common Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-background/50 hover:bg-background/80 transition-colors cursor-pointer">
                  <p className="font-medium mb-2">What's a healthy BMI?</p>
                  <p className="text-sm text-muted-foreground">A healthy BMI typically ranges from 18.5 to 24.9</p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 hover:bg-background/80 transition-colors cursor-pointer">
                  <p className="font-medium mb-2">How much water should I drink?</p>
                  <p className="text-sm text-muted-foreground">
                    Generally 8 glasses (2 liters) per day, adjusting for activity
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 hover:bg-background/80 transition-colors cursor-pointer">
                  <p className="font-medium mb-2">Best time to exercise?</p>
                  <p className="text-sm text-muted-foreground">
                    Morning or evening, consistency matters more than timing
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-background/50 hover:bg-background/80 transition-colors cursor-pointer">
                  <p className="font-medium mb-2">Recommended sleep hours?</p>
                  <p className="text-sm text-muted-foreground">7-9 hours per night for optimal health</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
