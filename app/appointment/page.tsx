import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AppointmentForm } from "@/components/appointment/appointment-form"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Clock, Calendar, CheckCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Book Appointment | BrightSmile Dental Clinic",
  description: "Schedule your dental appointment online. Choose your preferred service, date, and time slot for a convenient visit to BrightSmile Dental Clinic.",
}

const steps = [
  {
    icon: Calendar,
    title: "Choose Service",
    description: "Select the dental treatment you need.",
  },
  {
    icon: Clock,
    title: "Pick Date & Time",
    description: "Select your preferred appointment slot.",
  },
  {
    icon: CheckCircle,
    title: "Confirm Details",
    description: "Review and submit your booking request.",
  },
]

export default function AppointmentPage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block px-4 py-1.5 bg-accent text-accent-foreground text-sm font-medium rounded-full mb-4">
                Appointment
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-[#1E3A5F] mb-6 text-balance">
                Book Your Appointment
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Schedule your visit in just a few simple steps. Choose your service, 
                pick a convenient time, and we&apos;ll take care of the rest.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-12 bg-background border-b border-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <div key={step.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <span className="text-primary-foreground font-bold">{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1E3A5F] mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Appointment Form Section */}
        <section className="py-16 lg:py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Form */}
              <div className="lg:col-span-2">
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 lg:p-8">
                    <h2 className="text-2xl font-bold text-[#1E3A5F] mb-6">
                      Fill in Your Details
                    </h2>
                    <AppointmentForm />
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Time Slots Preview */}
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-[#1E3A5F] mb-4">Available Time Slots</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-2">Morning</h4>
                        <div className="flex flex-wrap gap-2">
                          {["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM"].map((time) => (
                            <span
                              key={time}
                              className="px-3 py-1.5 bg-secondary text-secondary-foreground text-sm rounded-full"
                            >
                              {time}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-2">Afternoon</h4>
                        <div className="flex flex-wrap gap-2">
                          {["2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM"].map((time) => (
                            <span
                              key={time}
                              className="px-3 py-1.5 bg-secondary text-secondary-foreground text-sm rounded-full"
                            >
                              {time}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Emergency Call */}
                <Card className="border-0 shadow-lg bg-[#1E3A5F] text-background">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-background mb-2">Need Urgent Care?</h3>
                    <p className="text-sm text-background/80 mb-4">
                      For dental emergencies, please call us directly. We offer same-day appointments for urgent cases.
                    </p>
                    <a
                      href="tel:+1234567890"
                      className="flex items-center gap-2 text-primary-foreground hover:text-primary transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                      <span className="font-semibold">(123) 456-7890</span>
                    </a>
                  </CardContent>
                </Card>

                {/* Clinic Hours */}
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-[#1E3A5F] mb-4">Clinic Hours</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monday - Friday</span>
                        <span className="font-medium text-[#1E3A5F]">9:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Saturday</span>
                        <span className="font-medium text-[#1E3A5F]">9:00 AM - 2:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Sunday</span>
                        <span className="font-medium text-[#1E3A5F]">Closed</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
