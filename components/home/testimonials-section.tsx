"use client"

import Image from "next/image"
import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    name: "Jennifer Adams",
    image: "/images/testimonial-1.jpg",
    rating: 5,
    review: "Dr. Mitchell and her team made me feel completely at ease. The clinic is beautiful, and the care I received was exceptional. My smile has never looked better!",
  },
  {
    name: "Michael Roberts",
    image: "/images/testimonial-2.jpg",
    rating: 5,
    review: "I was nervous about my root canal, but the staff was incredibly reassuring. The procedure was painless, and the follow-up care was excellent. Highly recommend!",
  },
  {
    name: "Emily Chen",
    image: "/images/testimonial-3.jpg",
    rating: 5,
    review: "The teeth whitening results exceeded my expectations! The entire process was comfortable, and the team was professional and friendly throughout.",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-sm font-medium rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] mb-4 text-balance">
            What Our Patients Say
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Don&apos;t just take our word for it. Here&apos;s what our satisfied patients have to say about their experience.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-secondary/50 border-0 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6 lg:p-8">
                <Quote className="w-10 h-10 text-primary/20 mb-4" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  &ldquo;{testimonial.review}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1E3A5F]">{testimonial.name}</h4>
                    <div className="flex gap-0.5">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
