import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Star, Award, GraduationCap } from "lucide-react"

const doctors = [
  {
    id: "dr-smith",
    name: "Dr. Sarah Smith",
    specialty: "General Medicine",
    image: "/professional-female-doctor.png",
    experience: "15+ years",
    education: "MD, Harvard Medical School",
    rating: 4.9,
    reviews: 127,
    bio: "Dr. Smith specializes in comprehensive primary care with a focus on preventive medicine and chronic disease management.",
    specializations: ["Preventive Care", "Chronic Disease", "Women's Health"],
    availability: "Mon-Fri: 9AM-5PM",
  },
  {
    id: "dr-johnson",
    name: "Dr. Michael Johnson",
    specialty: "Cardiology",
    image: "/professional-male-cardiologist-doctor.png",
    experience: "20+ years",
    education: "MD, Johns Hopkins University",
    rating: 4.8,
    reviews: 89,
    bio: "Leading cardiologist with expertise in interventional cardiology and heart disease prevention.",
    specializations: ["Interventional Cardiology", "Heart Surgery", "Cardiac Imaging"],
    availability: "Mon-Thu: 8AM-6PM",
  },
  {
    id: "dr-williams",
    name: "Dr. Emily Williams",
    specialty: "Pediatrics",
    image: "/professional-female-pediatrician-doctor.png",
    experience: "12+ years",
    education: "MD, Stanford University",
    rating: 4.9,
    reviews: 156,
    bio: "Compassionate pediatrician dedicated to providing comprehensive care for children from infancy through adolescence.",
    specializations: ["Child Development", "Vaccinations", "Adolescent Medicine"],
    availability: "Mon-Fri: 8AM-4PM",
  },
  {
    id: "dr-brown",
    name: "Dr. David Brown",
    specialty: "Dermatology",
    image: "/professional-male-dermatologist-doctor.png",
    experience: "18+ years",
    education: "MD, UCLA Medical School",
    rating: 4.7,
    reviews: 94,
    bio: "Expert dermatologist specializing in medical and cosmetic dermatology with advanced treatment options.",
    specializations: ["Skin Cancer", "Cosmetic Dermatology", "Dermatologic Surgery"],
    availability: "Tue-Sat: 9AM-5PM",
  },
  {
    id: "dr-davis",
    name: "Dr. Lisa Davis",
    specialty: "Orthopedics",
    image: "/professional-female-orthopedic-surgeon-doctor.png",
    experience: "16+ years",
    education: "MD, Mayo Clinic",
    rating: 4.8,
    reviews: 73,
    bio: "Orthopedic surgeon with expertise in joint replacement, sports medicine, and minimally invasive procedures.",
    specializations: ["Joint Replacement", "Sports Medicine", "Spine Surgery"],
    availability: "Mon-Wed: 7AM-3PM",
  },
  {
    id: "dr-wilson",
    name: "Dr. James Wilson",
    specialty: "Emergency Medicine",
    image: "/professional-male-emergency-doctor.png",
    experience: "14+ years",
    education: "MD, University of Pennsylvania",
    rating: 4.6,
    reviews: 112,
    bio: "Emergency medicine physician with extensive experience in trauma care and critical care medicine.",
    specializations: ["Trauma Care", "Critical Care", "Emergency Surgery"],
    availability: "24/7 Emergency Coverage",
  },
]

export default function DoctorsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="secondary" className="mb-4">
            Our Medical Team
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">Meet Our Expert Doctors</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our team of board-certified physicians brings years of experience and specialized expertise to provide you
            with the highest quality healthcare.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor) => (
              <Card
                key={doctor.id}
                className="group hover:shadow-lg transition-all duration-300 border-border overflow-hidden pt-0"
              >
                <div className="aspect-square bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <img
                    src={doctor.image || "/placeholder.svg"}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader className="space-y-4">
                  <div>
                    <CardTitle className="text-xl">{doctor.name}</CardTitle>
                    <Badge variant="secondary" className="mt-2">
                      {doctor.specialty}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{doctor.rating}</span>
                      <span className="text-muted-foreground">({doctor.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Award className="w-4 h-4" />
                      {doctor.experience}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{doctor.bio}</p>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <GraduationCap className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">{doctor.education}</span>
                    </div>

                    <div>
                      <h4 className="font-medium text-sm mb-2">Specializations:</h4>
                      <div className="flex flex-wrap gap-1">
                        {doctor.specializations.map((spec, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {spec}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="text-sm">
                      <span className="font-medium">Available: </span>
                      <span className="text-muted-foreground">{doctor.availability}</span>
                    </div>
                  </div>

                  <Button className="w-full flex items-center gap-2 mt-4">
                    <Calendar className="w-4 h-4" />
                    Book with {doctor.name.split(" ")[1]}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
