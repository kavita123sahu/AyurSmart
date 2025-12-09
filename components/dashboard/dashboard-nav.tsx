"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function DashboardNav() {
  const router = useRouter()

  const handleLogout = () => {
    // Clear auth data
    localStorage.removeItem("authToken")
    router.push("/")
  }

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent"></div>
            <span className="font-bold text-lg">AyuSmart</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/dashboard" className="text-sm hover:text-primary">
              Dashboard
            </Link>
            <Link href="/health-tracking" className="text-sm hover:text-primary">
              Health Tracking
            </Link>
            <Link href="/meals" className="text-sm hover:text-primary">
              Meal Plans
            </Link>
            <Link href="/telemedicine" className="text-sm hover:text-primary">
              Telemedicine
            </Link>
            <Link href="/profile" className="text-sm hover:text-primary">
              Profile
            </Link>
          </div>

          <Button variant="ghost" size="sm" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>
    </nav>
  )
}
