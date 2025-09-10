"use client"

import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, Clock, User, Filter, Download } from "lucide-react"
import { format, addDays, isSameDay, startOfWeek, endOfWeek, eachDayOfInterval } from "date-fns"

interface Appointment {
  id: string
  patientName: string
  service: string
  doctor: string
  date: Date
  time: string
  status: "confirmed" | "pending" | "cancelled"
  duration: number
}

// Mock appointment data
const mockAppointments: Appointment[] = [
  {
    id: "1",
    patientName: "John Smith",
    service: "General Medicine",
    doctor: "Dr. Sarah Smith",
    date: new Date(),
    time: "09:00 AM",
    status: "confirmed",
    duration: 30,
  },
  {
    id: "2",
    patientName: "Emily Johnson",
    service: "Cardiology",
    doctor: "Dr. Michael Johnson",
    date: new Date(),
    time: "10:30 AM",
    status: "pending",
    duration: 45,
  },
  {
    id: "3",
    patientName: "Michael Brown",
    service: "Pediatrics",
    doctor: "Dr. Emily Williams",
    date: addDays(new Date(), 1),
    time: "02:00 PM",
    status: "confirmed",
    duration: 30,
  },
  {
    id: "4",
    patientName: "Sarah Davis",
    service: "Dermatology",
    doctor: "Dr. David Brown",
    date: addDays(new Date(), 2),
    time: "11:00 AM",
    status: "confirmed",
    duration: 30,
  },
]

const doctors = [
  "All Doctors",
  "Dr. Sarah Smith",
  "Dr. Michael Johnson",
  "Dr. Emily Williams",
  "Dr. David Brown",
  "Dr. Lisa Davis",
  "Dr. James Wilson",
]

const services = [
  "All Services",
  "General Medicine",
  "Cardiology",
  "Pediatrics",
  "Dermatology",
  "Orthopedics",
  "Emergency Care",
]

export function AppointmentCalendar() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedDoctor, setSelectedDoctor] = useState("All Doctors")
  const [selectedService, setSelectedService] = useState("All Services")
  const [viewMode, setViewMode] = useState<"month" | "week" | "day">("month")

  // Filter appointments based on selected filters
  const filteredAppointments = mockAppointments.filter((appointment) => {
    const doctorMatch = selectedDoctor === "All Doctors" || appointment.doctor === selectedDoctor
    const serviceMatch = selectedService === "All Services" || appointment.service === selectedService
    return doctorMatch && serviceMatch
  })

  // Get appointments for selected date
  const selectedDateAppointments = filteredAppointments.filter((appointment) =>
    selectedDate ? isSameDay(appointment.date, selectedDate) : false,
  )

  // Get appointments with dates that have bookings
  const appointmentDates = filteredAppointments.map((apt) => apt.date)

  // Generate week view data
  const weekStart = selectedDate ? startOfWeek(selectedDate) : startOfWeek(new Date())
  const weekEnd = endOfWeek(weekStart)
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800 border-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      {/* Filters and Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5" />
                Appointment Calendar
              </CardTitle>
              <CardDescription>Manage and view all appointments</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Export
              </Button>
              <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                <Filter className="w-4 h-4" />
                Filters
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Select Doctor" />
              </SelectTrigger>
              <SelectContent>
                {doctors.map((doctor) => (
                  <SelectItem key={doctor} value={doctor}>
                    {doctor}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedService} onValueChange={setSelectedService}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Select Service" />
              </SelectTrigger>
              <SelectContent>
                {services.map((service) => (
                  <SelectItem key={service} value={service}>
                    {service}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2 ml-auto">
              <Button
                variant={viewMode === "month" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("month")}
              >
                Month
              </Button>
              <Button
                variant={viewMode === "week" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("week")}
              >
                Week
              </Button>
              <Button variant={viewMode === "day" ? "default" : "outline"} size="sm" onClick={() => setViewMode("day")}>
                Day
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar View */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>
                {viewMode === "month" && "Monthly View"}
                {viewMode === "week" && "Weekly View"}
                {viewMode === "day" && "Daily View"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {viewMode === "month" && (
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  modifiers={{
                    hasAppointment: appointmentDates,
                  }}
                  modifiersStyles={{
                    hasAppointment: {
                      backgroundColor: "hsl(var(--primary))",
                      color: "hsl(var(--primary-foreground))",
                      fontWeight: "bold",
                    },
                  }}
                  className="rounded-md border"
                />
              )}

              {viewMode === "week" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-7 gap-2">
                    {weekDays.map((day) => {
                      const dayAppointments = filteredAppointments.filter((apt) => isSameDay(apt.date, day))
                      return (
                        <div
                          key={day.toISOString()}
                          className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                            selectedDate && isSameDay(day, selectedDate)
                              ? "bg-primary text-primary-foreground"
                              : "hover:bg-muted"
                          }`}
                          onClick={() => setSelectedDate(day)}
                        >
                          <div className="text-sm font-medium">{format(day, "EEE")}</div>
                          <div className="text-lg">{format(day, "d")}</div>
                          {dayAppointments.length > 0 && (
                            <div className="text-xs mt-1">
                              <Badge variant="secondary" className="text-xs">
                                {dayAppointments.length}
                              </Badge>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {viewMode === "day" && selectedDate && (
                <div className="space-y-4">
                  <div className="text-center">
                    <h3 className="text-lg font-semibold">{format(selectedDate, "EEEE, MMMM d, yyyy")}</h3>
                  </div>
                  <div className="space-y-2">
                    {selectedDateAppointments.length > 0 ? (
                      selectedDateAppointments.map((appointment) => (
                        <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-muted-foreground" />
                              <span className="font-medium">{appointment.time}</span>
                            </div>
                            <div>
                              <div className="font-medium">{appointment.patientName}</div>
                              <div className="text-sm text-muted-foreground">{appointment.service}</div>
                            </div>
                          </div>
                          <Badge className={getStatusColor(appointment.status)}>{appointment.status}</Badge>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        No appointments scheduled for this day
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Appointment Details */}
        <div className="space-y-6">
          {/* Today's Appointments */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                {selectedDate ? `${format(selectedDate, "MMM d")} Appointments` : "Today's Appointments"}
              </CardTitle>
              <CardDescription>
                {selectedDateAppointments.length} appointment{selectedDateAppointments.length !== 1 ? "s" : ""}{" "}
                scheduled
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedDateAppointments.length > 0 ? (
                selectedDateAppointments.map((appointment) => (
                  <div key={appointment.id} className="space-y-3 p-3 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{appointment.patientName}</span>
                      </div>
                      <Badge className={getStatusColor(appointment.status)}>{appointment.status}</Badge>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        {appointment.time} ({appointment.duration} min)
                      </div>
                      <div>{appointment.service}</div>
                      <div>{appointment.doctor}</div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        View Details
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        Reschedule
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-muted-foreground">
                  <CalendarIcon className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No appointments for this date</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{filteredAppointments.length}</div>
                  <div className="text-sm text-muted-foreground">Total</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {filteredAppointments.filter((apt) => apt.status === "confirmed").length}
                  </div>
                  <div className="text-sm text-muted-foreground">Confirmed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">
                    {filteredAppointments.filter((apt) => apt.status === "pending").length}
                  </div>
                  <div className="text-sm text-muted-foreground">Pending</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">
                    {filteredAppointments.filter((apt) => apt.status === "cancelled").length}
                  </div>
                  <div className="text-sm text-muted-foreground">Cancelled</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
