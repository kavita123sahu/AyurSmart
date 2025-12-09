"use client"

import { useState, useEffect } from "react"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { MealSelector } from "@/components/meals/meal-selector"
import { MealLogger } from "@/components/meals/meal-logger"
import { NutritionTracker } from "@/components/meals/nutrition-tracker"
import { Button } from "@/components/ui/button"
import { LoadingSpinner } from "@/components/loading-spinner"

export default function MealsPage() {
  const [activeTab, setActiveTab] = useState<"plan" | "log" | "history">("plan")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(false)
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold">Meal Planning & Tracking</h1>
            <p className="text-muted-foreground">Manage your nutrition and build healthy eating habits</p>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 border-b border-border">
            <Button
              variant={activeTab === "plan" ? "default" : "ghost"}
              onClick={() => setActiveTab("plan")}
              className={activeTab === "plan" ? "bg-gradient-to-r from-primary to-secondary" : ""}
            >
              View Meal Plans
            </Button>
            <Button
              variant={activeTab === "log" ? "default" : "ghost"}
              onClick={() => setActiveTab("log")}
              className={activeTab === "log" ? "bg-gradient-to-r from-primary to-secondary" : ""}
            >
              Log Meal
            </Button>
            <Button
              variant={activeTab === "history" ? "default" : "ghost"}
              onClick={() => setActiveTab("history")}
              className={activeTab === "history" ? "bg-gradient-to-r from-primary to-secondary" : ""}
            >
              Nutrition History
            </Button>
          </div>

          {error && (
            <div className="p-4 bg-destructive/10 border border-destructive text-destructive rounded-lg">{error}</div>
          )}

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === "plan" && <MealSelector />}
            {activeTab === "log" && <MealLogger />}
            {activeTab === "history" && <NutritionTracker />}
          </div>
        </div>
      </main>
    </div>
  )
}
