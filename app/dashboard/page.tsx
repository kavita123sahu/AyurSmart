"use client"

import { useState, useEffect } from "react"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { HealthStats } from "@/components/dashboard/health-stats"
import { HealthChart } from "@/components/dashboard/health-chart"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { LoadingSpinner } from "@/components/loading-spinner"

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [dashboardData, setDashboardData] = useState(null)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch("/api/dashboard/data")
        if (!response.ok) {
          throw new Error("Failed to load dashboard data")
        }

        const data = await response.json()
        setDashboardData(data)
      } catch (err) {
        const message = err instanceof Error ? err.message : "An error occurred"
        setError(message)
        console.error("[v0] Dashboard error:", message)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive text-destructive rounded-lg">
            {error}
          </div>
        )}

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <HealthStats />
              <HealthChart />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <QuickActions />
              <RecentActivity />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
