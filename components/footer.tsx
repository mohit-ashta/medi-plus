import Link from "next/link"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">M+</span>
              </div>
              <span className="text-xl font-bold text-foreground">MediPlus</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Providing exceptional healthcare services with compassionate care and cutting-edge medical technology.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Our Services
              </Link>
              <Link href="/doctors" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Find a Doctor
              </Link>
              <Link href="/appointments" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Book Appointment
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                About Us
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Services</h3>
            <nav className="flex flex-col space-y-2">
              <span className="text-muted-foreground text-sm">General Medicine</span>
              <span className="text-muted-foreground text-sm">Cardiology</span>
              <span className="text-muted-foreground text-sm">Pediatrics</span>
              <span className="text-muted-foreground text-sm">Emergency Care</span>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground text-sm">info@medicareplus.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground text-sm">123 Healthcare Ave, Medical City</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground text-sm">24/7 Emergency Care</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2025 MediPlus. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  )
}
