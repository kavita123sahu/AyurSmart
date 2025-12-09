"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function BookingForm() {
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    doctorId: "",
    date: "",
    time: "",
    consultationType: "general",
    symptoms: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(false)

    try {
      if (!formData.doctorId || !formData.date || !formData.time) {
        throw new Error("Please fill in all required fields")
      }

      const response = await fetch("/api/telemedicine/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to book appointment")
      }

      setSuccess(true)
      setFormData({
        doctorId: "",
        date: "",
        time: "",
        consultationType: "general",
        symptoms: "",
      })
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      const message = err instanceof Error ? err.message : "An error occurred"
      setError(message)
      console.error("[v0] Booking error:", message)
    }
  }

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Book a Consultation</CardTitle>
        <CardDescription>Schedule a video call with a healthcare professional</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-3 bg-destructive/10 border border-destructive text-destructive text-sm rounded-lg">
              {error}
            </div>
          )}

          {success && (
            <div className="p-3 bg-accent/10 border border-accent text-accent text-sm rounded-lg">
              Appointment booked successfully! Check your email for confirmation.
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Select Doctor *</label>
            <select
              name="doctorId"
              value={formData.doctorId}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Choose a doctor</option>
              <option value="dr-smith">Dr. James Smith - General Physician</option>
              <option value="dr-patel">Dr. Priya Patel - Nutritionist</option>
              <option value="dr-chen">Dr. Wei Chen - Cardiologist</option>
              <option value="dr-williams">Dr. Sarah Williams - Psychiatrist</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Consultation Type *</label>
            <select
              name="consultationType"
              value={formData.consultationType}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="general">General Checkup</option>
              <option value="follow-up">Follow-up</option>
              <option value="emergency">Emergency</option>
              <option value="prescription">Prescription Refill</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Time *</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Describe Your Symptoms</label>
            <textarea
              name="symptoms"
              value={formData.symptoms}
              onChange={handleChange}
              placeholder="Tell the doctor about your symptoms or concerns..."
              rows={4}
              className="w-full px-4 py-2 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <Button type="submit" className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground">
            Book Appointment
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
