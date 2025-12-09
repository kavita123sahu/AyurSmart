"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface SubscriptionPlansProps {
  currentPlan: string
}

const plans = [
  {
    id: "free",
    name: "Starter",
    price: "₹0",
    description: "Perfect for trying out",
    features: [
      "Basic health tracking",
      "Weekly meal suggestions",
      "AI chat support (limited)",
      "2 telemedicine consultations/month",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "₹299",
    period: "/month",
    description: "Most popular for serious health goals",
    features: [
      "Advanced health analytics",
      "Personalized meal plans",
      "Unlimited AI support",
      "Telemedicine (4 consultations)",
      "Fitness tracking",
      "Progress reports",
    ],
    highlighted: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: "₹699",
    period: "/month",
    description: "Full health management suite",
    features: [
      "Everything in Pro",
      "Unlimited telemedicine",
      "Genetic health insights",
      "Priority support (24/7)",
      "Custom health plans",
      "Family accounts (3)",
    ],
  },
]

export function SubscriptionPlans({ currentPlan }: SubscriptionPlansProps) {
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleUpgrade = async (planId: string) => {
    setError(null)
    setProcessing(true)

    try {
      const response = await fetch("/api/billing/upgrade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId }),
      })

      if (!response.ok) {
        throw new Error("Failed to upgrade plan")
      }

      // Redirect to payment or show success
      alert("Plan upgraded successfully!")
    } catch (err) {
      const message = err instanceof Error ? err.message : "An error occurred"
      setError(message)
      console.error("[v0] Upgrade error:", message)
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="p-4 bg-destructive/10 border border-destructive text-destructive rounded-lg">{error}</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={`transition-all ${
              plan.highlighted ? "ring-2 ring-primary shadow-xl scale-105 md:scale-100" : ""
            }`}
          >
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="text-accent mt-1">✓</span>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                disabled={processing || currentPlan === plan.id}
                onClick={() => handleUpgrade(plan.id)}
                className={`w-full ${
                  plan.highlighted ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground" : ""
                }`}
                variant={plan.highlighted ? "default" : "outline"}
              >
                {currentPlan === plan.id ? "Current Plan" : processing ? "Processing..." : "Choose Plan"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
