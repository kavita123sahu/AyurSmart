"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    icon: "📊",
    title: "Health Tracking",
    description: "Monitor vital signs, steps, sleep, and more with smart analytics",
  },
  {
    icon: "🍽️",
    title: "AI Meal Plans",
    description: "Personalized nutrition plans based on your health goals",
  },
  {
    icon: "👨‍⚕️",
    title: "Telemedicine",
    description: "Connect with doctors anytime, anywhere for consultations",
  },
  {
    icon: "🤖",
    title: "AI Assistant",
    description: "24/7 AI chatbot for health queries and recommendations",
  },
  {
    icon: "💪",
    title: "Fitness Plans",
    description: "Customized workout routines tailored to your fitness level",
  },
  {
    icon: "📈",
    title: "Progress Reports",
    description: "Detailed analytics and progress tracking over time",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 bg-card/50">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold">Powerful Features</h2>
          <p className="text-xl text-muted-foreground">Everything you need for holistic health management</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <Card key={idx} className="card-hover border-border">
              <CardHeader>
                <div className="text-4xl mb-2">{feature.icon}</div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
