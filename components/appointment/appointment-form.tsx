"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CheckCircle, Loader2, AlertCircle, Clock } from "lucide-react"

const services = [
  "Teeth Cleaning",
  "Root Canal Treatment",
  "Dental Implants",
  "Teeth Whitening",
  "Orthodontics / Braces",
  "Smile Makeover",
  "General Checkup",
  "Emergency Care",
]

const ALL_TIME_SLOTS = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
]

export function AppointmentForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [selectedDate, setSelectedDate] = useState("")
  const [selectedService, setSelectedService] = useState("")
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("")

  const [bookedSlots, setBookedSlots] = useState<string[]>([])
  const [loadingSlots, setLoadingSlots] = useState(false)

  // Fetch booked slots whenever the selected date changes
  const fetchBookedSlots = useCallback(async (date: string) => {
    if (!date) return
    setLoadingSlots(true)
    setSelectedTimeSlot("") // Reset time slot when date changes
    try {
      const res = await fetch(`/api/appointment?date=${encodeURIComponent(date)}&t=${Date.now()}`)
      const data = await res.json()
      setBookedSlots(data.bookedSlots || [])
    } catch {
      setBookedSlots([])
    } finally {
      setLoadingSlots(false)
    }
  }, [])

  useEffect(() => {
    if (selectedDate) {
      fetchBookedSlots(selectedDate)
    }
  }, [selectedDate, fetchBookedSlots])

  const availableSlots = ALL_TIME_SLOTS.filter(
    (slot) => !bookedSlots.includes(slot)
  )

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const form = e.currentTarget
    const formData = new FormData(form)

    const payload = {
      fullName: formData.get("fullName") as string,
      phone: formData.get("phone") as string,
      email: formData.get("email") as string,
      service: selectedService,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      notes: formData.get("notes") as string,
    }

    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (data.success) {
        setIsSuccess(true)
        form.reset()
        setSelectedDate("")
        setSelectedService("")
        setSelectedTimeSlot("")
        setBookedSlots([])
      } else if (res.status === 409) {
        // Slot was grabbed by someone else — refresh
        setError(data.message || "This slot was just booked. Please pick another time.")
        fetchBookedSlots(selectedDate)
        setSelectedTimeSlot("")
      } else {
        setError(data.message || "Something went wrong. Please try again.")
      }
    } catch {
      setError("Network error. Please check your connection and try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-[#1E3A5F] mb-3">
          Appointment Request Submitted!
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto mb-6">
          Thank you for booking with us. Our team will contact you shortly to confirm your appointment.
        </p>
        <Button
          onClick={() => setIsSuccess(false)}
          variant="outline"
          className="rounded-full"
        >
          Book Another Appointment
        </Button>
      </div>
    )
  }

  return (
    <form id="appointment-form" onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-4 bg-destructive/10 text-destructive rounded-lg text-sm flex items-start gap-2">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Full Name */}
        <div className="space-y-2">
          <Label htmlFor="fullName" className="text-[#1E3A5F]">
            Full Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="fullName"
            name="fullName"
            placeholder="John Doe"
            required
            className="rounded-lg border-border focus:border-primary focus:ring-primary"
          />
        </div>

        {/* Phone Number */}
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-[#1E3A5F]">
            Phone Number <span className="text-destructive">*</span>
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="(123) 456-7890"
            required
            className="rounded-lg border-border focus:border-primary focus:ring-primary"
          />
        </div>

        {/* Email Address */}
        <div className="space-y-2">
          <Label htmlFor="email" className="text-[#1E3A5F]">
            Email Address <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="john@example.com"
            required
            className="rounded-lg border-border focus:border-primary focus:ring-primary"
          />
        </div>

        {/* Select Service */}
        <div className="space-y-2">
          <Label htmlFor="service" className="text-[#1E3A5F]">
            Select Service <span className="text-destructive">*</span>
          </Label>
          <Select
            name="service"
            required
            value={selectedService}
            onValueChange={setSelectedService}
          >
            <SelectTrigger className="rounded-lg border-border focus:border-primary focus:ring-primary">
              <SelectValue placeholder="Choose a service" />
            </SelectTrigger>
            <SelectContent>
              {services.map((service) => (
                <SelectItem key={service} value={service.toLowerCase().replace(/\s+/g, "-")}>
                  {service}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Preferred Date */}
        <div className="space-y-2">
          <Label htmlFor="date" className="text-[#1E3A5F]">
            Preferred Date <span className="text-destructive">*</span>
          </Label>
          <Input
            id="date"
            name="date"
            type="date"
            required
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className="rounded-lg border-border focus:border-primary focus:ring-primary"
          />
        </div>

        {/* Available Time Slot */}
        <div className="space-y-2">
          <Label htmlFor="timeSlot" className="text-[#1E3A5F] flex items-center gap-2">
            Preferred Time <span className="text-destructive">*</span>
            {loadingSlots && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground font-normal">
                <Loader2 className="w-3 h-3 animate-spin" />
                Checking availability...
              </span>
            )}
          </Label>

          {!selectedDate ? (
            <div className="flex items-center gap-2 h-10 px-3 rounded-lg border border-border bg-muted/40 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              Please select a date first
            </div>
          ) : loadingSlots ? (
            <div className="flex items-center gap-2 h-10 px-3 rounded-lg border border-border bg-muted/40 text-sm text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              Loading available slots...
            </div>
          ) : availableSlots.length === 0 ? (
            <div className="flex items-center gap-2 h-10 px-3 rounded-lg border border-destructive/40 bg-destructive/5 text-sm text-destructive">
              <AlertCircle className="w-4 h-4" />
              No slots available on this date. Please choose another day.
            </div>
          ) : (
            <Select
              name="timeSlot"
              required
              value={selectedTimeSlot}
              onValueChange={setSelectedTimeSlot}
            >
              <SelectTrigger className="rounded-lg border-border focus:border-primary focus:ring-primary">
                <SelectValue placeholder={`${availableSlots.length} slots available`} />
              </SelectTrigger>
              <SelectContent>
                {availableSlots.map((slot) => (
                  <SelectItem key={slot} value={slot}>
                    {slot}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {/* Booked slots info */}
          {selectedDate && !loadingSlots && bookedSlots.length > 0 && (
            <p className="text-xs text-muted-foreground">
              {bookedSlots.length} slot{bookedSlots.length > 1 ? "s" : ""} already booked on this date
            </p>
          )}
        </div>
      </div>

      {/* Additional Notes */}
      <div className="space-y-2">
        <Label htmlFor="notes" className="text-[#1E3A5F]">
          Additional Notes
        </Label>
        <Textarea
          id="notes"
          name="notes"
          placeholder="Please share any specific concerns or information we should know..."
          rows={4}
          className="rounded-lg border-border focus:border-primary focus:ring-primary resize-none"
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isSubmitting || !selectedDate || !selectedTimeSlot || availableSlots.length === 0}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Submitting...
          </>
        ) : (
          "Book Appointment"
        )}
      </Button>

      <p className="text-sm text-muted-foreground text-center">
        By submitting this form, you agree to our{" "}
        <a href="#" className="text-primary hover:underline">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  )
}
