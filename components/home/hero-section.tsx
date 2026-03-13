"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 bg-secondary overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#CFEFFF] rounded-full opacity-40 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent rounded-full opacity-40 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 bg-accent text-accent-foreground text-sm font-medium rounded-full">
                Premium Dental Care
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1E3A5F] leading-tight text-balance">
                Your Smile, Our{" "}
                <span className="text-primary">Priority</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                Experience exceptional dental care in a comfortable, modern environment. 
                Our experienced team is dedicated to giving you the healthy, beautiful smile you deserve.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/appointment">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto"
                >
                  Book Appointment
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 border-2 border-[#1E3A5F] text-[#1E3A5F] hover:bg-[#1E3A5F] hover:text-background transition-all duration-300 w-full sm:w-auto"
                >
                  Contact Us
                </Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center shadow-md">
                  <span className="text-primary font-bold text-lg">15+</span>
                </div>
                <span className="text-sm text-muted-foreground">Years<br />Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center shadow-md">
                  <span className="text-primary font-bold text-lg">5K+</span>
                </div>
                <span className="text-sm text-muted-foreground">Happy<br />Patients</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center shadow-md">
                  <span className="text-primary font-bold text-lg">4.9</span>
                </div>
                <span className="text-sm text-muted-foreground">Rating<br />Score</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-fade-in-up stagger-2">
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-primary/10 rounded-[2rem] rotate-6" />
              <div className="absolute inset-0 bg-accent/50 rounded-[2rem] -rotate-3" />
              <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl">
                <Image
                  src="/images/hero-dentist.jpg"
                  alt="Friendly dentist consultation with a smiling patient"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
