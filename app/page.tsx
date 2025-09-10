import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  Heart,
  Shield,
  Users,
  Award,
  Stethoscope,
  Activity,
  Phone,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="relative bg-gradient-to-br from-primary/5 to-accent/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  Trusted Healthcare Provider
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                  Your Health, Our{" "}
                  <span className="text-primary">Priority</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Experience exceptional healthcare with our team of expert
                  doctors, state-of-the-art facilities, and personalized care
                  tailored to your needs.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/appointments">
                  <Button size="lg" className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Book Appointment
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  className="flex items-center gap-2 bg-transparent"
                >
                  <Phone className="w-5 h-5" />
                  Emergency: (555) 911-HELP
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">50K+</div>
                  <div className="text-sm text-muted-foreground">
                    Patients Served
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">100+</div>
                  <div className="text-sm text-muted-foreground">
                    Expert Doctors
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">
                    Emergency Care
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center">
                <img
                  src="/modern-hospital-building-with-medical-professional.png"
                  alt="Modern healthcare facility"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="secondary" className="w-fit mx-auto">
              Our Services
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Comprehensive Healthcare Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From routine check-ups to specialized treatments, we provide a
              full range of medical services with the highest standards of care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Cardiology",
                description:
                  "Expert heart care with advanced diagnostic and treatment options.",
                features: ["ECG & Echo", "Heart Surgery", "Preventive Care"],
              },
              {
                icon: Activity,
                title: "General Medicine",
                description:
                  "Comprehensive primary care for all your health needs.",
                features: [
                  "Health Checkups",
                  "Chronic Disease",
                  "Preventive Care",
                ],
              },
              {
                icon: Users,
                title: "Pediatrics",
                description:
                  "Specialized care for infants, children, and adolescents.",
                features: [
                  "Vaccinations",
                  "Growth Monitoring",
                  "Child Development",
                ],
              },
              {
                icon: Shield,
                title: "Emergency Care",
                description:
                  "24/7 emergency services with rapid response times.",
                features: ["Trauma Care", "Critical Care", "Ambulance Service"],
              },
              {
                icon: Stethoscope,
                title: "Specialized Care",
                description:
                  "Expert specialists for complex medical conditions.",
                features: ["Neurology", "Orthopedics", "Dermatology"],
              },
              {
                icon: Award,
                title: "Preventive Care",
                description:
                  "Proactive health management and wellness programs.",
                features: [
                  "Health Screenings",
                  "Wellness Plans",
                  "Lifestyle Coaching",
                ],
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="group shadow-xl shadow-primary/30 transition-all duration-300 border-border bg-primary text-white rounded-4xl cursor-pointer border-0"
              >
                <CardHeader className="space-y-4">
                  <div className="w-12 h-12 bg-card rounded-lg flex items-center justify-center group-hover:bg-white transition-all duration-500">
                    <service.icon className="w-6 h-6 text-black group-hover:text-primary transition-all duration-500" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-base mt-2 text-card">
                      {service.description}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-sm text-card"
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  Why Choose MediPlus
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
                  Excellence in Healthcare Delivery
                </h2>
                <p className="text-lg text-muted-foreground">
                  We combine cutting-edge medical technology with compassionate
                  care to deliver the best possible outcomes for our patients.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: Clock,
                    title: "Quick Appointments",
                    description:
                      "Easy online booking with same-day availability for urgent care.",
                  },
                  {
                    icon: Award,
                    title: "Expert Doctors",
                    description:
                      "Board-certified physicians with years of specialized experience.",
                  },
                  {
                    icon: Shield,
                    title: "Advanced Technology",
                    description:
                      "State-of-the-art medical equipment and diagnostic tools.",
                  },
                ].map((feature, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center">
                <img
                  src="/medical-team-of-doctors-and-nurses-in-modern-hospi.png"
                  alt="Medical team"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground">
                Ready to Take Control of Your Health?
              </h2>
              <p className="text-xl text-primary-foreground/90">
                Schedule your appointment today and experience the difference of
                personalized healthcare.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/appointments">
                <Button
                  size="lg"
                  variant="secondary"
                  className="flex items-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  Book Your Appointment
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/services">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  Learn More About Our Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
