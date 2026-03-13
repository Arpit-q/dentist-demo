"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-[#1E3A5F] relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-background mb-6 text-balance">
          Ready for a Healthier Smile?
        </h2>
        <p className="text-lg text-background/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          Schedule your appointment today and take the first step towards the smile you&apos;ve always wanted. 
          Our friendly team is here to help.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/appointment">
            <Button
              size="lg"
              className="bg-background text-[#1E3A5F] hover:bg-background/90 rounded-full px-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-pulse-subtle w-full sm:w-auto"
            >
              Book Your Appointment
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <a href="tel:+1234567890">
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 border-2 border-background/30 text-background bg-transparent hover:bg-background/10 transition-all duration-300 w-full sm:w-auto"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call (123) 456-7890
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
