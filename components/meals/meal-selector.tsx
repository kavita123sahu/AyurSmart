"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const mealPlans = [
  {
    id: 1,
    name: "Weight Loss",
    description: "Calorie-controlled plan focused on protein",
    calories: 1800,
    meals: [
      { name: "Breakfast", items: ["Oatmeal with berries", "Green tea"], calories: 350 },
      { name: "Lunch", items: ["Grilled chicken salad", "Olive oil dressing"], calories: 500 },
      { name: "Snack", items: ["Apple with almond butter"], calories: 200 },
      { name: "Dinner", items: ["Baked fish with vegetables"], calories: 450 },
    ],
  },
  {
    id: 2,
    name: "Muscle Gain",
    description: "High-protein plan for strength training",
    calories: 2500,
    meals: [
      { name: "Breakfast", items: ["Eggs with whole wheat toast", "Orange juice"], calories: 500 },
      { name: "Lunch", items: ["Chicken breast with rice and broccoli"], calories: 700 },
      { name: "Snack", items: ["Protein shake with banana"], calories: 400 },
      { name: "Dinner", items: ["Lean beef with sweet potato"], calories: 650 },
    ],
  },
  {
    id: 3,
    name: "Balanced",
    description: "Balanced nutrition for overall wellness",
    calories: 2000,
    meals: [
      { name: "Breakfast", items: ["Whole grain cereal", "Milk", "Berries"], calories: 400 },
      { name: "Lunch", items: ["Turkey sandwich with veggies"], calories: 550 },
      { name: "Snack", items: ["Greek yogurt with nuts"], calories: 250 },
      { name: "Dinner", items: ["Salmon with asparagus and quinoa"], calories: 600 },
    ],
  },
]

export function MealSelector() {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mealPlans.map((plan) => (
          <Card
            key={plan.id}
            className={`card-hover cursor-pointer transition-all ${
              selectedPlan === plan.id ? "ring-2 ring-primary" : ""
            }`}
            onClick={() => setSelectedPlan(plan.id)}
          >
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-3xl font-bold text-accent">{plan.calories}</p>
                <p className="text-sm text-muted-foreground">Daily calories</p>
              </div>
              <Button
                className={selectedPlan === plan.id ? "w-full bg-gradient-to-r from-primary to-secondary" : "w-full"}
                variant={selectedPlan === plan.id ? "default" : "outline"}
              >
                {selectedPlan === plan.id ? "Selected" : "Select Plan"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedPlan && (
        <Card className="bg-card/50">
          <CardHeader>
            <CardTitle>Today's Meal Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mealPlans
                .find((p) => p.id === selectedPlan)
                ?.meals.map((meal) => (
                  <div key={meal.name} className="p-4 rounded-lg border border-border">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold">{meal.name}</h3>
                      <span className="text-sm bg-accent/20 text-accent px-2 py-1 rounded">{meal.calories} cal</span>
                    </div>
                    <ul className="space-y-1">
                      {meal.items.map((item) => (
                        <li key={item} className="text-sm text-muted-foreground">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
