"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"

const plans = [
  {
    name: "Starter",
    price: "₹0",
    description: "Perfect for trying out",
    features: ["Basic health tracking", "Weekly meal suggestions", "AI chat support (limited)", "Mobile app access"],
  },
  {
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
    name: "Premium",
    price: "₹699",
    period: "/month",
    description: "Full health management suite",
    features: [
      "Everything in Pro",
      "Unlimited telemedicine",
      "Genetic health insights",
      "Priority support",
      "Custom health plans",
      "Family accounts",
    ],
  },
]

export function PricingSection() {
  const router = useRouter()

  return (
    <section id="pricing" className="py-20 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold">Simple, Transparent Pricing</h2>
          <p className="text-xl text-muted-foreground">Choose the perfect plan for your health journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`border-2 transition-all ${
                plan.highlighted ? "border-primary shadow-xl scale-105" : "border-border"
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
                  className={`w-full ${
                    plan.highlighted ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground" : ""
                  }`}
                  variant={plan.highlighted ? "default" : "outline"}
                  onClick={() => router.push("/signup")}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
