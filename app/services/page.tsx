import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Activity,
  Users,
  Shield,
  Stethoscope,
  Award,
  Clock,
  Calendar,
} from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Cardiology",
    description:
      "Comprehensive heart care with advanced diagnostic and treatment options for all cardiac conditions.",
    features: [
      "ECG & Echocardiogram",
      "Cardiac Catheterization",
      "Heart Surgery",
      "Preventive Cardiology",
    ],
    duration: "45-60 min",
    price: "From $200",
  },
  {
    icon: Activity,
    title: "General Medicine",
    description:
      "Primary healthcare services for routine check-ups, chronic disease management, and preventive care.",
    features: [
      "Annual Physical Exams",
      "Chronic Disease Management",
      "Preventive Screenings",
      "Health Consultations",
    ],
    duration: "30-45 min",
    price: "From $150",
  },
  {
    icon: Users,
    title: "Pediatrics",
    description:
      "Specialized medical care for infants, children, and adolescents with focus on growth and development.",
    features: [
      "Well-Child Visits",
      "Vaccinations",
      "Growth & Development",
      "Pediatric Emergencies",
    ],
    duration: "30-45 min",
    price: "From $120",
  },
  {
    icon: Shield,
    title: "Emergency Care",
    description:
      "24/7 emergency medical services with rapid response times and critical care capabilities.",
    features: [
      "Trauma Care",
      "Critical Care",
      "Emergency Surgery",
      "Ambulance Services",
    ],
    duration: "Variable",
    price: "Insurance Based",
  },
  {
    icon: Stethoscope,
    title: "Specialized Care",
    description:
      "Expert medical specialists for complex conditions requiring advanced treatment approaches.",
    features: ["Neurology", "Orthopedics", "Dermatology", "Gastroenterology"],
    duration: "45-60 min",
    price: "From $250",
  },
  {
    icon: Award,
    title: "Preventive Care",
    description:
      "Proactive health management programs designed to prevent illness and promote wellness.",
    features: [
      "Health Screenings",
      "Wellness Programs",
      "Lifestyle Coaching",
      "Nutrition Counseling",
    ],
    duration: "30-60 min",
    price: "From $100",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-accent/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="secondary" className="mb-4">
            Our Medical Services
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Comprehensive Healthcare Solutions
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From routine check-ups to specialized treatments, we provide a full
            range of medical services with the highest standards of care and
            cutting-edge technology.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group shadow-xl shadow-primary/30 transition-all duration-300 border-border bg-primary text-white rounded-4xl cursor-pointer border-0"
              >
                <CardHeader className="space-y-4">
                <div className="w-12 h-12 bg-card rounded-lg flex items-center justify-center group-hover:bg-white transition-all duration-500">
                    <service.icon className="w-6 h-6 text-black group-hover:text-primary transition-all duration-500" />
                  </div>
                  <div>
                    <CardTitle className="text-xl text-white">{service.title}</CardTitle>
                    <CardDescription className="text-base mt-2 text-white">
                      {service.description}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6 ">
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-sm text-white"
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-white">
                      <Clock className="w-4 h-4" />
                      {service.duration}
                    </div>
                    <div className="font-semibold text-white">
                      {service.price}
                    </div>
                  </div>

                  <Button className="w-full flex items-center gap-2 bg-card text-primary hover:bg-accent/80 hover:text-white cursor-pointer">
                    <Calendar className="w-4 h-4" />
                    Book Appointment
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
