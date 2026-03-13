import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Check, Sparkles, Heart, CircleDot, Sun, Smile, Crown } from "lucide-react"

export const metadata: Metadata = {
  title: "Our Services | BrightSmile Dental Clinic",
  description: "Explore our comprehensive dental services including teeth cleaning, root canal treatment, dental implants, teeth whitening, orthodontics, and smile makeover.",
}

const services = [
  {
    icon: Sparkles,
    title: "Teeth Cleaning",
    image: "/images/service-cleaning.jpg",
    description: "Professional teeth cleaning removes plaque, tartar, and surface stains that regular brushing cannot eliminate. Our hygienists use advanced tools for a thorough, comfortable cleaning experience.",
    benefits: [
      "Prevents gum disease",
      "Freshens breath",
      "Removes stubborn stains",
      "Early cavity detection",
      "Polished, smooth teeth",
    ],
  },
  {
    icon: Heart,
    title: "Root Canal Treatment",
    image: "/images/service-rootcanal.jpg",
    description: "Modern root canal treatment is virtually painless and saves infected teeth from extraction. We use advanced techniques to remove infection while preserving your natural tooth structure.",
    benefits: [
      "Saves natural teeth",
      "Relieves tooth pain",
      "Prevents infection spread",
      "Minimally invasive",
      "Long-lasting results",
    ],
  },
  {
    icon: CircleDot,
    title: "Dental Implants",
    image: "/images/service-implants.jpg",
    description: "Dental implants are the gold standard for tooth replacement. These permanent solutions look, feel, and function like natural teeth, restoring your smile and confidence.",
    benefits: [
      "Permanent solution",
      "Natural appearance",
      "Preserves jawbone",
      "No dietary restrictions",
      "Easy maintenance",
    ],
  },
  {
    icon: Sun,
    title: "Teeth Whitening",
    image: "/images/service-whitening.jpg",
    description: "Achieve a brighter, more radiant smile with our professional whitening treatments. Our safe, effective procedures can lighten teeth several shades in just one visit.",
    benefits: [
      "Immediate results",
      "Safe for enamel",
      "Custom treatment plans",
      "Long-lasting brightness",
      "Boosts confidence",
    ],
  },
  {
    icon: Crown,
    title: "Orthodontics",
    image: "/images/service-orthodontics.jpg",
    description: "Straighten your teeth with our modern orthodontic solutions. From traditional braces to clear aligners, we offer options to fit your lifestyle and achieve perfect alignment.",
    benefits: [
      "Improved bite function",
      "Easier cleaning",
      "Clear aligner options",
      "Custom treatment plans",
      "Enhanced smile aesthetics",
    ],
  },
  {
    icon: Smile,
    title: "Smile Makeover",
    image: "/images/service-makeover.jpg",
    description: "Transform your smile with our comprehensive makeover services. Combining multiple treatments, we create a personalized plan to give you the smile of your dreams.",
    benefits: [
      "Customized approach",
      "Multiple treatments combined",
      "Dramatic transformation",
      "Facial harmony",
      "Lasting confidence",
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="pt-28 pb-16 lg:pt-36 lg:pb-24 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block px-4 py-1.5 bg-accent text-accent-foreground text-sm font-medium rounded-full mb-4">
                Our Services
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-[#1E3A5F] mb-6 text-balance">
                Comprehensive Dental Care for Your Whole Family
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From routine cleanings to advanced cosmetic procedures, we offer a full range of 
                dental services tailored to your unique needs.
              </p>
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="py-20 lg:py-28 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-32">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`relative group ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="absolute inset-0 bg-primary/10 rounded-2xl translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-300" />
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold text-[#1E3A5F]">{service.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-3 pt-2">
                    <h3 className="font-semibold text-[#1E3A5F]">Benefits:</h3>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-2 text-muted-foreground">
                          <Check className="w-5 h-5 text-primary shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href="/appointment">
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 mt-4">
                      Book This Service
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Before/After Section */}
        <section className="py-20 lg:py-28 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 bg-secondary text-secondary-foreground text-sm font-medium rounded-full mb-4">
                Results
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3A5F] mb-4 text-balance">
                Beautiful Smile Transformations
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                See the amazing results our patients have achieved through our professional treatments.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((num) => (
                <Card key={num} className="overflow-hidden border-0 shadow-lg">
                  <CardContent className="p-0">
                    <div className="grid grid-cols-2">
                      <div className="relative aspect-square">
                        <Image
                          src={`/images/before-${num}.jpg`}
                          alt={`Before treatment ${num}`}
                          fill
                          className="object-cover"
                        />
                        <span className="absolute bottom-2 left-2 px-2 py-1 bg-[#1E3A5F]/80 text-background text-xs rounded">
                          Before
                        </span>
                      </div>
                      <div className="relative aspect-square">
                        <Image
                          src={`/images/after-${num}.jpg`}
                          alt={`After treatment ${num}`}
                          fill
                          className="object-cover"
                        />
                        <span className="absolute bottom-2 right-2 px-2 py-1 bg-primary/80 text-primary-foreground text-xs rounded">
                          After
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 bg-[#1E3A5F]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-background mb-6 text-balance">
              Ready to Transform Your Smile?
            </h2>
            <p className="text-lg text-background/80 mb-10 leading-relaxed">
              Schedule a consultation today and discover the perfect treatment plan for your dental goals.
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
