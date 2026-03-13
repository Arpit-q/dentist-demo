import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, GraduationCap, Award, Clock, Heart, Shield, Users, Stethoscope } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us | BrightSmile Dental Clinic",
  description: "Learn about BrightSmile Dental Clinic, our experienced team, and our commitment to providing exceptional dental care in a comfortable environment.",
}

const values = [
  {
    icon: Heart,
    title: "Patient Comfort",
    description: "We prioritize your comfort with gentle techniques, modern amenities, and a calming environment.",
  },
  {
    icon: Stethoscope,
    title: "Advanced Technology",
    description: "State-of-the-art equipment for accurate diagnostics and effective treatments.",
  },
  {
    icon: Shield,
    title: "Hygiene & Safety",
    description: "Strict sterilization protocols and premium hygiene standards for your protection.",
  },
  {
    icon: Users,
    title: "Personalized Care",
    description: "Customized treatment plans designed around your unique dental needs and goals.",
  },
]

const team = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Lead Dentist & Founder",
    image: "/images/dentist-portrait.jpg",
    education: "DDS, Harvard School of Dental Medicine",
    experience: "15+ years",
  },
  {
    name: "Dr. James Wilson",
    role: "Orthodontist",
    image: "/images/team-2.jpg",
    education: "DMD, Columbia University",
    experience: "12+ years",
  },
  {
    name: "Dr. Emily Chen",
    role: "Cosmetic Dentist",
    image: "/images/team-3.jpg",
    education: "DDS, UCLA School of Dentistry",
    experience: "10+ years",
  },
]

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="pt-28 pb-16 lg:pt-36 lg:pb-24 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block px-4 py-1.5 bg-accent text-accent-foreground text-sm font-medium rounded-full mb-4">
                About Us
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-[#1E3A5F] mb-6 text-balance">
                Your Trusted Partner in Dental Health
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                For over 15 years, BrightSmile Dental Clinic has been dedicated to providing 
                exceptional dental care in a warm, welcoming environment.
              </p>
            </div>
          </div>
        </section>

        {/* Clinic Story Section */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Image */}
              <div className="relative group">
                <div className="absolute inset-0 bg-primary/10 rounded-2xl translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-300" />
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src="/images/clinic-exterior.jpg"
                    alt="BrightSmile Dental Clinic"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] text-balance">
                  Our Story
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Founded in 2010 by Dr. Sarah Mitchell, BrightSmile Dental Clinic was born from 
                  a vision to create a dental practice that truly puts patients first. We believe 
                  that everyone deserves access to high-quality dental care in an environment that 
                  feels comfortable and welcoming.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Over the years, we have grown from a small practice into a comprehensive dental 
                  center, serving thousands of patients and families. Our commitment to excellence, 
                  continuous learning, and patient satisfaction remains at the heart of everything we do.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, our team of experienced professionals uses the latest technology and 
                  techniques to deliver outstanding results, while maintaining the personal touch 
                  that has made us a trusted name in dental care.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Values Section */}
        <section className="py-20 lg:py-28 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-sm font-medium rounded-full mb-4">
                Our Values
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] mb-4 text-balance">
                What We Stand For
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Our core values guide every interaction and treatment, ensuring you receive 
                the best possible care experience.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <Card
                  key={value.title}
                  className="bg-background border-0 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#1E3A5F] mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Meet the Team Section */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-sm font-medium rounded-full mb-4">
                Our Team
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] mb-4 text-balance">
                Meet Our Expert Dentists
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Our team of highly skilled professionals is dedicated to providing you with 
                exceptional dental care.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.map((member) => (
                <Card
                  key={member.name}
                  className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-[#1E3A5F] mb-1">{member.name}</h3>
                    <p className="text-primary font-medium mb-4">{member.role}</p>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-primary" />
                        <span>{member.education}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>{member.experience} experience</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Clinic Gallery Section */}
        <section className="py-20 lg:py-28 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-sm font-medium rounded-full mb-4">
                Our Facility
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] mb-4 text-balance">
                Experience Our Modern Clinic
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Our state-of-the-art facility is designed with your comfort and care in mind.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5].map((num) => (
                <div
                  key={num}
                  className={`relative overflow-hidden rounded-2xl group ${
                    num === 1 ? "col-span-2 row-span-2" : ""
                  }`}
                >
                  <div className="absolute inset-0 bg-[#1E3A5F]/0 group-hover:bg-[#1E3A5F]/20 transition-colors duration-300 z-10" />
                  <Image
                    src={`/images/gallery-${num}.jpg`}
                    alt={`Clinic facility ${num}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 bg-[#1E3A5F]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-background mb-6 text-balance">
              Ready to Experience the BrightSmile Difference?
            </h2>
            <p className="text-lg text-background/80 mb-10 leading-relaxed">
              Join our family of happy patients and discover why so many trust us with their dental care.
            </p>
            <Link href="/appointment">
              <Button
                size="lg"
                className="bg-background text-[#1E3A5F] hover:bg-background/90 rounded-full px-8 shadow-lg"
              >
                Book Your Appointment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
