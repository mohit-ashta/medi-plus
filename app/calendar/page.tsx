import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AppointmentCalendar } from "@/components/appointment-calendar"

export default function CalendarPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground">Appointment Calendar</h1>
            <p className="text-xl text-muted-foreground">
              Manage and view all appointments with our comprehensive calendar system.
            </p>
          </div>
          <AppointmentCalendar />
        </div>
      </main>
      <Footer />
    </div>
  )
}
