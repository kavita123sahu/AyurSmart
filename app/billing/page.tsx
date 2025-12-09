"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { SubscriptionPlans } from "@/components/billing/subscription-plans"
import { BillingHistory } from "@/components/billing/billing-history"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LoadingSpinner } from "@/components/loading-spinner"

export default function BillingPage() {
  const [activeTab, setActiveTab] = useState<"plans" | "history" | "payment">("plans")
  const [loading, setLoading] = useState(true)
  const [currentPlan, setCurrentPlan] = useState("free")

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
            <h1 className="text-4xl font-bold">Billing & Subscriptions</h1>
            <p className="text-muted-foreground">Manage your subscription and payment methods</p>
          </div>

          {/* Current Plan Card */}
          <Card className="bg-gradient-to-r from-primary/10 to-secondary/10">
            <CardHeader>
              <CardTitle>Current Plan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-3xl font-bold capitalize">{currentPlan}</p>
                  <p className="text-muted-foreground">You are on the {currentPlan} plan</p>
                </div>
                {currentPlan === "free" && (
                  <Button className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
                    Upgrade Now
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Tab Navigation */}
          <div className="flex gap-2 border-b border-border">
            <Button
              variant={activeTab === "plans" ? "default" : "ghost"}
              onClick={() => setActiveTab("plans")}
              className={activeTab === "plans" ? "bg-gradient-to-r from-primary to-secondary" : ""}
            >
              Upgrade Plans
            </Button>
            <Button
              variant={activeTab === "history" ? "default" : "ghost"}
              onClick={() => setActiveTab("history")}
              className={activeTab === "history" ? "bg-gradient-to-r from-primary to-secondary" : ""}
            >
              Billing History
            </Button>
            <Button
              variant={activeTab === "payment" ? "default" : "ghost"}
              onClick={() => setActiveTab("payment")}
              className={activeTab === "payment" ? "bg-gradient-to-r from-primary to-secondary" : ""}
            >
              Payment Method
            </Button>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === "plans" && <SubscriptionPlans currentPlan={currentPlan} />}
            {activeTab === "history" && <BillingHistory />}
            {activeTab === "payment" && <PaymentMethod />}
          </div>
        </div>
      </main>
    </div>
  )
}

function PaymentMethod() {
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(false)

    try {
      const response = await fetch("/api/billing/payment-method", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      })

      if (!response.ok) throw new Error("Failed to add card")

      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      const message = err instanceof Error ? err.message : "An error occurred"
      setError(message)
      console.error("[v0] Payment method error:", message)
    }
  }

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Payment Methods</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Existing Card */}
        <div className="p-4 border border-border rounded-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-semibold">Visa ending in 4242</p>
              <p className="text-sm text-muted-foreground">Expires 12/2026</p>
            </div>
            <span className="px-2 py-1 bg-accent/20 text-accent text-xs rounded font-semibold">Primary</span>
          </div>
        </div>

        {/* Add New Card */}
        <form onSubmit={handleAddCard} className="space-y-4 pt-4 border-t border-border">
          {error && (
            <div className="p-3 bg-destructive/10 border border-destructive text-destructive text-sm rounded-lg">
              {error}
            </div>
          )}
          {success && (
            <div className="p-3 bg-accent/10 border border-accent text-accent text-sm rounded-lg">
              Card added successfully!
            </div>
          )}

          <h3 className="font-semibold">Add New Payment Method</h3>
          <Button type="submit" className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
            Add Card
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
