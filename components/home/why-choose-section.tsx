"use client"

import { Shield, Award, HeartPulse, Users } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Experienced Dentists",
    description: "Our team of certified dental professionals brings over 15 years of combined experience.",
  },
  {
    icon: Shield,
    title: "Modern Equipment",
    description: "State-of-the-art dental technology for precise diagnostics and comfortable treatments.",
  },
  {
    icon: HeartPulse,
    title: "Hygienic Standards",
    description: "Strict sterilization protocols and premium hygiene standards for your safety.",
  },
  {
    icon: Users,
    title: "Patient Comfort",
    description: "Relaxing environment with personalized care to make every visit stress-free.",
  },
]

export function WhyChooseSection() {
  return (
    <section className="py-20 lg:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 bg-accent text-accent-foreground text-sm font-medium rounded-full">
                Why Choose Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] text-balance">
                Excellence in Every Aspect of Dental Care
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We combine advanced technology with compassionate care to provide you with 
                the best dental experience possible. Your comfort and satisfaction are our 
                top priorities.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group flex items-start gap-4 p-4 rounded-xl bg-background hover:shadow-md transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                    <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1E3A5F] mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-background rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">15+</div>
                <p className="text-muted-foreground">Years of Experience</p>
              </div>
              <div className="bg-primary rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 mt-8">
                <div className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-2">5K+</div>
                <p className="text-primary-foreground/80">Happy Patients</p>
              </div>
              <div className="bg-accent rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl lg:text-5xl font-bold text-[#1E3A5F] mb-2">20+</div>
                <p className="text-muted-foreground">Expert Dentists</p>
              </div>
              <div className="bg-background rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 mt-8">
                <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">99%</div>
                <p className="text-muted-foreground">Patient Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
