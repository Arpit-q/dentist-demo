"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GraduationCap, Award, Clock } from "lucide-react"

export function DentistSection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/10 rounded-2xl translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-300" />
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/dentist-portrait.jpg"
                alt="Dr. Sarah Mitchell - Lead Dentist"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-sm font-medium rounded-full">
                Meet the Dentist
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] text-balance">
                Dr. Sarah Mitchell
              </h2>
              <p className="text-primary font-medium">
                Lead Dentist & Founder
              </p>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              With over 15 years of experience in general and cosmetic dentistry, Dr. Mitchell 
              is dedicated to providing exceptional dental care. Her gentle approach and 
              commitment to patient comfort have made her a trusted name in dental health.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#1E3A5F]">Education</h4>
                  <p className="text-sm text-muted-foreground">DDS, Harvard School of Dental Medicine</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#1E3A5F]">Certifications</h4>
                  <p className="text-sm text-muted-foreground">American Board of Dental Specialists</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#1E3A5F]">Experience</h4>
                  <p className="text-sm text-muted-foreground">15+ Years in Practice</p>
                </div>
              </div>
            </div>

            <Link href="/about">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 mt-4">
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
