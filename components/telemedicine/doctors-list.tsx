"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const doctors = [
  {
    id: 1,
    name: "Dr. James Smith",
    specialty: "General Physician",
    experience: "12 years",
    rating: 4.8,
    reviews: 245,
    availability: "Available today",
    consultationFee: "₹500",
    languages: ["English", "Hindi"],
  },
  {
    id: 2,
    name: "Dr. Priya Patel",
    specialty: "Nutritionist & Dietitian",
    experience: "8 years",
    rating: 4.9,
    reviews: 180,
    availability: "Available in 2 hours",
    consultationFee: "₹400",
    languages: ["English", "Hindi", "Gujarati"],
  },
  {
    id: 3,
    name: "Dr. Wei Chen",
    specialty: "Cardiologist",
    experience: "15 years",
    rating: 4.7,
    reviews: 320,
    availability: "Available tomorrow",
    consultationFee: "₹800",
    languages: ["English", "Mandarin"],
  },
  {
    id: 4,
    name: "Dr. Sarah Williams",
    specialty: "Mental Health Counselor",
    experience: "10 years",
    rating: 4.9,
    reviews: 290,
    availability: "Available today",
    consultationFee: "₹600",
    languages: ["English"],
  },
]

export function DoctorsList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {doctors.map((doctor) => (
        <Card key={doctor.id} className="card-hover">
          <CardHeader>
            <CardTitle className="flex items-start justify-between">
              <div>
                <p>{doctor.name}</p>
                <p className="text-sm font-normal text-muted-foreground">{doctor.specialty}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1">
                  <span className="text-accent">★</span>
                  <span className="font-semibold">{doctor.rating}</span>
                </div>
                <p className="text-xs text-muted-foreground">{doctor.reviews} reviews</p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Experience</p>
                <p className="font-semibold">{doctor.experience}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Consultation Fee</p>
                <p className="font-semibold">{doctor.consultationFee}</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-muted-foreground mb-2">Languages</p>
              <div className="flex flex-wrap gap-2">
                {doctor.languages.map((lang) => (
                  <span key={lang} className="px-2 py-1 bg-muted text-sm rounded">
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-3 bg-accent/10 rounded-lg">
              <p className="text-sm text-accent font-medium">{doctor.availability}</p>
            </div>

            <Button className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground">
              Book Consultation
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
