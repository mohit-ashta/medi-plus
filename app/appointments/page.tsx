import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AppointmentBooking } from "@/components/appointment-booking"

export default function AppointmentsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground">Book Your Appointment</h1>
            <p className="text-xl text-muted-foreground">
              Schedule your visit with our expert healthcare professionals in just a few simple steps.
            </p>
          </div>
          <AppointmentBooking />
        </div>
      </main>
      <Footer />
    </div>
  )
}
