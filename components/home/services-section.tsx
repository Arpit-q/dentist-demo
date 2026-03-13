"use client"

import Link from "next/link"
import { Sparkles, Heart, CircleDot, Sun, Smile, Crown } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Sparkles,
    title: "Teeth Cleaning",
    description: "Professional cleaning to remove plaque, tartar, and stains for a healthier smile.",
  },
  {
    icon: Heart,
    title: "Root Canal",
    description: "Painless root canal treatment to save infected teeth and relieve discomfort.",
  },
  {
    icon: CircleDot,
    title: "Dental Implants",
    description: "Permanent tooth replacement solutions that look and feel like natural teeth.",
  },
  {
    icon: Sun,
    title: "Teeth Whitening",
    description: "Professional whitening treatments for a brighter, more confident smile.",
  },
  {
    icon: Smile,
    title: "Smile Makeover",
    description: "Comprehensive cosmetic treatments to transform your smile completely.",
  },
  {
    icon: Crown,
    title: "Orthodontics",
    description: "Modern braces and aligners for perfectly straight, beautiful teeth.",
  },
]

export function ServicesSection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-sm font-medium rounded-full mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] mb-4 text-balance">
            Comprehensive Dental Care
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From routine check-ups to advanced cosmetic procedures, we offer a full range of 
            dental services to keep your smile healthy and beautiful.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Link href="/services" key={service.title}>
              <Card
                className={cn(
                  "group h-full bg-background border-border/50 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer",
                  "animate-fade-in-up opacity-0",
                  `stagger-${index + 1}`
                )}
                style={{ animationFillMode: "forwards", animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 lg:p-8">
                  <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-105 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#1E3A5F] mb-3 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300"
          >
            View All Services
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
