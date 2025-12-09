"use client"

import { useState, useEffect } from "react"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LoadingSpinner } from "@/components/loading-spinner"
import { apiCall } from "@/lib/api-client"

interface UserProfile {
  id: string
  email: string
  name: string
  age?: number
  height?: number
  weight?: number
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    height: "",
    weight: "",
  })

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      setLoading(true)
      const data = await apiCall("/api/users")
      setUser(data)
      setFormData({
        name: data.name || "",
        age: data.age?.toString() || "",
        height: data.height?.toString() || "",
        weight: data.weight?.toString() || "",
      })
      setError(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to fetch profile"
      setError(message)
      console.error("[v0] Fetch error:", message)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateProfile = async () => {
    try {
      const updated = await apiCall("/api/users", {
        method: "PUT",
        body: JSON.stringify({
          name: formData.name,
          age: formData.age ? Number(formData.age) : undefined,
          height: formData.height ? Number(formData.height) : undefined,
          weight: formData.weight ? Number(formData.weight) : undefined,
        }),
      })

      setUser(updated)
      setIsEditing(false)
      setError(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to update profile"
      setError(message)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardNav />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <LoadingSpinner />
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Profile</h1>
          <p className="text-muted-foreground">Manage your personal information and health data</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive text-destructive rounded-lg">
            {error}
          </div>
        )}

        {user && (
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal and health details</CardDescription>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-input bg-background"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email (Read-only)</label>
                    <input
                      type="email"
                      value={user.email}
                      disabled
                      className="w-full px-4 py-2 rounded-lg border border-input bg-muted text-muted-foreground"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Age</label>
                      <input
                        type="number"
                        value={formData.age}
                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                        placeholder="30"
                        className="w-full px-4 py-2 rounded-lg border border-input bg-background"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Height (cm)</label>
                      <input
                        type="number"
                        value={formData.height}
                        onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                        placeholder="175"
                        className="w-full px-4 py-2 rounded-lg border border-input bg-background"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Weight (kg)</label>
                      <input
                        type="number"
                        value={formData.weight}
                        onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                        placeholder="70"
                        step="0.1"
                        className="w-full px-4 py-2 rounded-lg border border-input bg-background"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button onClick={handleUpdateProfile} className="bg-gradient-to-r from-primary to-secondary">
                      Save Changes
                    </Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Full Name</p>
                    <p className="text-lg font-semibold">{user.name}</p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <p className="text-lg">{user.email}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Age</p>
                      <p className="text-lg font-semibold">{user.age || "Not set"}</p>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Height</p>
                      <p className="text-lg font-semibold">{user.height ? `${user.height} cm` : "Not set"}</p>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Weight</p>
                      <p className="text-lg font-semibold">{user.weight ? `${user.weight} kg` : "Not set"}</p>
                    </div>
                  </div>

                  <Button onClick={() => setIsEditing(true)} className="bg-gradient-to-r from-primary to-secondary">
                    Edit Profile
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
