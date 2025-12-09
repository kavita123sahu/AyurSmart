"use client"

import { useState } from "react"
import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { DoctorsList } from "@/components/telemedicine/doctors-list"
import { BookingForm } from "@/components/telemedicine/booking-form"
import { UpcomingAppointments } from "@/components/telemedicine/upcoming-appointments"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function TelemedicinePage() {
  const [activeTab, setActiveTab] = useState<"book" | "appointments" | "doctors">("book")

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold">Telemedicine Consultations</h1>
            <p className="text-muted-foreground">Connect with qualified healthcare professionals anytime</p>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 border-b border-border">
            <Button
              variant={activeTab === "book" ? "default" : "ghost"}
              onClick={() => setActiveTab("book")}
              className={activeTab === "book" ? "bg-gradient-to-r from-primary to-secondary" : ""}
            >
              Book Consultation
            </Button>
            <Button
              variant={activeTab === "appointments" ? "default" : "ghost"}
              onClick={() => setActiveTab("appointments")}
              className={activeTab === "appointments" ? "bg-gradient-to-r from-primary to-secondary" : ""}
            >
              My Appointments
            </Button>
            <Button
              variant={activeTab === "doctors" ? "default" : "ghost"}
              onClick={() => setActiveTab("doctors")}
              className={activeTab === "doctors" ? "bg-gradient-to-r from-primary to-secondary" : ""}
            >
              Find Doctors
            </Button>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === "book" && <BookingForm />}
            {activeTab === "appointments" && <UpcomingAppointments />}
            {activeTab === "doctors" && <DoctorsList />}
          </div>

          {/* Info Section */}
          <Card className="bg-accent/5 border-accent/20">
            <CardHeader>
              <CardTitle>How Telemedicine Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">1</div>
                  <p>
                    <span className="font-semibold">Choose Doctor</span> - Browse our network of verified healthcare
                    professionals
                  </p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">2</div>
                  <p>
                    <span className="font-semibold">Book Slot</span> - Select your preferred date and time for
                    consultation
                  </p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">3</div>
                  <p>
                    <span className="font-semibold">Video Call</span> - Connect securely at the scheduled time
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
