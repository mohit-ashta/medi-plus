"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import {
  CheckCircle,
  Clock,
  User,
  CalendarIcon,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

interface AppointmentData {
  service: string;
  doctor: string;
  date: Date | undefined;
  time: string;
  patientInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    reason: string;
  };
}

const services = [
  { id: "general", name: "General Medicine", duration: "30 min" },
  { id: "cardiology", name: "Cardiology", duration: "45 min" },
  { id: "pediatrics", name: "Pediatrics", duration: "30 min" },
  { id: "dermatology", name: "Dermatology", duration: "30 min" },
  { id: "orthopedics", name: "Orthopedics", duration: "45 min" },
  { id: "emergency", name: "Emergency Consultation", duration: "60 min" },
];

const doctors = [
  {
    id: "dr-smith",
    name: "Dr. Sarah Smith",
    specialty: "General Medicine",
    available: ["general"],
  },
  {
    id: "dr-johnson",
    name: "Dr. Michael Johnson",
    specialty: "Cardiology",
    available: ["cardiology"],
  },
  {
    id: "dr-williams",
    name: "Dr. Emily Williams",
    specialty: "Pediatrics",
    available: ["pediatrics"],
  },
  {
    id: "dr-brown",
    name: "Dr. David Brown",
    specialty: "Dermatology",
    available: ["dermatology"],
  },
  {
    id: "dr-davis",
    name: "Dr. Lisa Davis",
    specialty: "Orthopedics",
    available: ["orthopedics"],
  },
  {
    id: "dr-wilson",
    name: "Dr. James Wilson",
    specialty: "Emergency Medicine",
    available: ["emergency"],
  },
];

const timeSlots = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
];

export function AppointmentBooking() {
  const [currentStep, setCurrentStep] = useState(1);
  const [appointmentData, setAppointmentData] = useState<AppointmentData>({
    service: "",
    doctor: "",
    date: undefined,
    time: "",
    patientInfo: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      dateOfBirth: "",
      reason: "",
    },
  });

  const steps = [
    {
      number: 1,
      title: "Select Service",
      description: "Choose your medical service",
    },
    {
      number: 2,
      title: "Choose Doctor",
      description: "Pick your preferred doctor",
    },
    { number: 3, title: "Date & Time", description: "Select appointment slot" },
    { number: 4, title: "Patient Info", description: "Provide your details" },
    { number: 5, title: "Confirmation", description: "Review and confirm" },
  ];

  const availableDoctors = doctors.filter((doctor) =>
    appointmentData.service
      ? doctor.available.includes(appointmentData.service)
      : true
  );

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    console.log("Appointment booked:", appointmentData);
    alert(JSON.stringify(appointmentData));
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= step.number
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {currentStep > step.number ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  step.number
                )}
              </div>
              <div className="text-center mt-2">
                <div className="text-sm font-medium text-foreground">
                  {step.title}
                </div>
                <div className="text-xs text-muted-foreground hidden sm:block">
                  {step.description}
                </div>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className="flex-1 h-px bg-border mx-4" />
            )}
          </div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {currentStep === 1 && <User className="w-5 h-5" />}
            {currentStep === 2 && <User className="w-5 h-5" />}
            {currentStep === 3 && <CalendarIcon className="w-5 h-5" />}
            {currentStep === 4 && <User className="w-5 h-5" />}
            {currentStep === 5 && <CheckCircle className="w-5 h-5" />}
            {steps[currentStep - 1].title}
          </CardTitle>
          <CardDescription>
            {steps[currentStep - 1].description}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {currentStep === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service) => (
                <Card
                  key={service.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    appointmentData.service === service.id
                      ? "ring-2 ring-primary"
                      : ""
                  }`}
                  onClick={() =>
                    setAppointmentData({
                      ...appointmentData,
                      service: service.id,
                      doctor: "",
                    })
                  }
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-foreground">
                          {service.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">
                            {service.duration}
                          </span>
                        </div>
                      </div>
                      {appointmentData.service === service.id && (
                        <CheckCircle className="w-5 h-5 text-primary" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {currentStep === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableDoctors.map((doctor) => (
                <Card
                  key={doctor.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    appointmentData.doctor === doctor.id
                      ? "ring-2 ring-primary"
                      : ""
                  }`}
                  onClick={() =>
                    setAppointmentData({
                      ...appointmentData,
                      doctor: doctor.id,
                    })
                  }
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-foreground">
                          {doctor.name}
                        </h3>
                        <Badge variant="secondary" className="mt-2">
                          {doctor.specialty}
                        </Badge>
                      </div>
                      {appointmentData.doctor === doctor.id && (
                        <CheckCircle className="w-5 h-5 text-primary" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {currentStep === 3 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <Label className="text-base font-medium mb-4 block">
                  Select Date
                </Label>
                <Calendar
                  mode="single"
                  selected={appointmentData.date}
                  onSelect={(date) =>
                    setAppointmentData({ ...appointmentData, date, time: "" })
                  }
                  disabled={(date) => date < new Date() || date.getDay() === 0}
                  className="rounded-md border"
                />
              </div>
              <div>
                <Label className="text-base font-medium mb-4 block">
                  Available Time Slots
                </Label>
                {appointmentData.date ? (
                  <div className="grid grid-cols-2 gap-3">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        variant={
                          appointmentData.time === time ? "default" : "outline"
                        }
                        className="justify-center"
                        onClick={() =>
                          setAppointmentData({ ...appointmentData, time })
                        }
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    Please select a date first
                  </p>
                )}
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={appointmentData.patientInfo.firstName}
                    onChange={(e) =>
                      setAppointmentData({
                        ...appointmentData,
                        patientInfo: {
                          ...appointmentData.patientInfo,
                          firstName: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={appointmentData.patientInfo.lastName}
                    onChange={(e) =>
                      setAppointmentData({
                        ...appointmentData,
                        patientInfo: {
                          ...appointmentData.patientInfo,
                          lastName: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={appointmentData.patientInfo.email}
                    onChange={(e) =>
                      setAppointmentData({
                        ...appointmentData,
                        patientInfo: {
                          ...appointmentData.patientInfo,
                          email: e.target.value,
                        },
                      })
                    }
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={appointmentData.patientInfo.phone}
                    onChange={(e) =>
                      setAppointmentData({
                        ...appointmentData,
                        patientInfo: {
                          ...appointmentData.patientInfo,
                          phone: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={appointmentData.patientInfo.dateOfBirth}
                    onChange={(e) =>
                      setAppointmentData({
                        ...appointmentData,
                        patientInfo: {
                          ...appointmentData.patientInfo,
                          dateOfBirth: e.target.value,
                        },
                      })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="reason">Reason for Visit</Label>
                  <Textarea
                    id="reason"
                    placeholder="Please describe your symptoms or reason for the appointment..."
                    value={appointmentData.patientInfo.reason}
                    onChange={(e) =>
                      setAppointmentData({
                        ...appointmentData,
                        patientInfo: {
                          ...appointmentData.patientInfo,
                          reason: e.target.value,
                        },
                      })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="bg-primary rounded-lg p-6">
                <h3 className="font-semibold text-white mb-4">
                  Appointment Summary
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-white">Service</Label>
                    <p className="font-medium text-white ">
                      {
                        services.find((s) => s.id === appointmentData.service)
                          ?.name
                      }
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm text-white">Doctor</Label>
                    <p className="font-medium text-white">
                      {
                        doctors.find((d) => d.id === appointmentData.doctor)
                          ?.name
                      }
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm text-white">Date</Label>
                    <p className="font-medium text-white">
                      {appointmentData.date?.toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm text-white">Time</Label>
                    <p className="font-medium text-white">
                      {appointmentData.time}
                    </p>
                  </div>
                </div>
                <Separator className="my-4" />
                <div>
                  <Label className="text-sm text-white">Patient</Label>
                  <p className="font-medium text-white">
                    {appointmentData.patientInfo.firstName}{" "}
                    {appointmentData.patientInfo.lastName}
                  </p>
                  <p className="text-sm text-white">
                    {appointmentData.patientInfo.email}
                  </p>
                  <p className="text-sm text-white">
                    {appointmentData.patientInfo.phone}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between pt-6">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex items-center gap-2 bg-transparent"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>

            {currentStep < 5 ? (
              <Button
                onClick={handleNext}
                disabled={
                  (currentStep === 1 && !appointmentData.service) ||
                  (currentStep === 2 && !appointmentData.doctor) ||
                  (currentStep === 3 &&
                    (!appointmentData.date || !appointmentData.time)) ||
                  (currentStep === 4 &&
                    (!appointmentData.patientInfo.firstName ||
                      !appointmentData.patientInfo.lastName ||
                      !appointmentData.patientInfo.email))
                }
                className="flex items-center gap-2"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                className="flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Confirm Appointment
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
