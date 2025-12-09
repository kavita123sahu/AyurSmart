"use client"

import { useState, useEffect } from "react"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LoadingSpinner } from "@/components/loading-spinner"
import { Trash2, Edit2, Plus } from "lucide-react"
import { apiCall } from "@/lib/api-client"

interface HealthRecord {
  id: string
  date: string
  heartRate: number
  steps: number
  sleep: number
  weight: number
}

export default function HealthTrackingPage() {
  const [records, setRecords] = useState<HealthRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    heartRate: "",
    steps: "",
    sleep: "",
    weight: "",
  })

  useEffect(() => {
    fetchRecords()
  }, [])

  const fetchRecords = async () => {
    try {
      setLoading(true)
      const data = await apiCall("/api/health-tracking")
      setRecords(data)
      setError(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to fetch records"
      setError(message)
      console.error("[v0] Fetch error:", message)
    } finally {
      setLoading(false)
    }
  }

  const handleAddRecord = async () => {
    try {
      if (!formData.heartRate || !formData.steps || !formData.sleep || !formData.weight) {
        alert("All fields are required")
        return
      }

      const newRecord = await apiCall("/api/health-tracking", {
        method: "POST",
        body: JSON.stringify({
          heartRate: Number(formData.heartRate),
          steps: Number(formData.steps),
          sleep: Number(formData.sleep),
          weight: Number(formData.weight),
        }),
      })

      setRecords([newRecord, ...records])
      setFormData({ heartRate: "", steps: "", sleep: "", weight: "" })
      setIsAdding(false)
      setError(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to add record"
      setError(message)
    }
  }

  const handleUpdateRecord = async (id: string) => {
    try {
      if (!formData.heartRate || !formData.steps || !formData.sleep || !formData.weight) {
        alert("All fields are required")
        return
      }

      const updatedRecord = await apiCall(`/api/health-tracking/${id}`, {
        method: "PUT",
        body: JSON.stringify({
          heartRate: Number(formData.heartRate),
          steps: Number(formData.steps),
          sleep: Number(formData.sleep),
          weight: Number(formData.weight),
        }),
      })

      setRecords(records.map((r) => (r.id === id ? updatedRecord : r)))
      setFormData({ heartRate: "", steps: "", sleep: "", weight: "" })
      setEditingId(null)
      setError(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to update record"
      setError(message)
    }
  }

  const handleDeleteRecord = async (id: string) => {
    if (!confirm("Are you sure you want to delete this record?")) return

    try {
      await apiCall(`/api/health-tracking/${id}`, {
        method: "DELETE",
      })

      setRecords(records.filter((r) => r.id !== id))
      setError(null)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to delete record"
      setError(message)
    }
  }

  const handleEdit = (record: HealthRecord) => {
    setFormData({
      heartRate: record.heartRate.toString(),
      steps: record.steps.toString(),
      sleep: record.sleep.toString(),
      weight: record.weight.toString(),
    })
    setEditingId(record.id)
  }

  const handleCancel = () => {
    setFormData({ heartRate: "", steps: "", sleep: "", weight: "" })
    setIsAdding(false)
    setEditingId(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Health Tracking</h1>
          <p className="text-muted-foreground">Track your daily health metrics and progress</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive text-destructive rounded-lg">
            {error}
          </div>
        )}

        {/* Add/Edit Form */}
        {(isAdding || editingId) && (
          <Card className="mb-8 border-primary/20">
            <CardHeader>
              <CardTitle>{editingId ? "Edit Record" : "Add Health Record"}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Heart Rate (bpm)</label>
                  <input
                    type="number"
                    value={formData.heartRate}
                    onChange={(e) => setFormData({ ...formData, heartRate: e.target.value })}
                    placeholder="72"
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Steps</label>
                  <input
                    type="number"
                    value={formData.steps}
                    onChange={(e) => setFormData({ ...formData, steps: e.target.value })}
                    placeholder="8000"
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Sleep (hours)</label>
                  <input
                    type="number"
                    value={formData.sleep}
                    onChange={(e) => setFormData({ ...formData, sleep: e.target.value })}
                    placeholder="7.5"
                    step="0.5"
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background"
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
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <Button
                  onClick={() => (editingId ? handleUpdateRecord(editingId) : handleAddRecord())}
                  className="bg-gradient-to-r from-primary to-secondary"
                >
                  {editingId ? "Update Record" : "Add Record"}
                </Button>
                <Button variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {!isAdding && !editingId && (
          <div className="mb-6">
            <Button onClick={() => setIsAdding(true)} className="bg-gradient-to-r from-primary to-secondary">
              <Plus className="w-4 h-4 mr-2" />
              Add Health Record
            </Button>
          </div>
        )}

        {/* Records List */}
        {loading ? (
          <LoadingSpinner />
        ) : records.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No health records yet. Add your first record!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {records.map((record) => (
              <Card key={record.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="py-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-lg font-semibold">{record.date}</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                        <div>
                          <p className="text-sm text-muted-foreground">Heart Rate</p>
                          <p className="text-xl font-bold">{record.heartRate} bpm</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Steps</p>
                          <p className="text-xl font-bold">{record.steps}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Sleep</p>
                          <p className="text-xl font-bold">{record.sleep}h</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Weight</p>
                          <p className="text-xl font-bold">{record.weight} kg</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(record)} className="gap-1">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteRecord(record.id)}
                        className="gap-1 text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
