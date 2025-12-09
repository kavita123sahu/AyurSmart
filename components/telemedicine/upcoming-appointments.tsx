"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const appointments = [
  {
    id: 1,
    doctorName: "Dr. James Smith",
    specialty: "General Physician",
    date: "2025-01-15",
    time: "10:00 AM",
    status: "confirmed",
    type: "Video Call",
  },
  {
    id: 2,
    doctorName: "Dr. Priya Patel",
    specialty: "Nutritionist",
    date: "2025-01-18",
    time: "2:30 PM",
    status: "confirmed",
    type: "Video Call",
  },
  {
    id: 3,
    doctorName: "Dr. Wei Chen",
    specialty: "Cardiologist",
    date: "2025-01-20",
    time: "4:00 PM",
    status: "pending",
    type: "Video Call",
  },
]

export function UpcomingAppointments() {
  if (appointments.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No upcoming appointments</p>
            <Button className="bg-gradient-to-r from-primary to-secondary">Book Your First Consultation</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {appointments.map((apt) => (
        <Card key={apt.id} className="card-hover">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{apt.doctorName}</h3>
                <p className="text-sm text-muted-foreground">{apt.specialty}</p>
                <div className="flex flex-wrap gap-4 mt-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Date</p>
                    <p className="font-medium">{new Date(apt.date).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Time</p>
                    <p className="font-medium">{apt.time}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Status</p>
                    <p className={`font-medium ${apt.status === "confirmed" ? "text-accent" : "text-primary"}`}>
                      {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">Reschedule</Button>
                <Button className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
                  Join Call
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
