// app/page.tsx - Homepage complet folosind componentele existente
import type { Metadata } from 'next'
import Link from 'next/link'
import {Phone, Star, ArrowRight, Calendar, Heart} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Typography } from '@/components/core/Typography'
import { Section } from '@/components/core/Section'
import { Layout } from '@/components/layout'

// Import componentele existente
import { HomepageHero } from '@/components/sections/HeroSection/HeroSection'
import { ServicesGrid } from '@/components/sections/ServicesGrid/ServicesGrid'
import { HomepageStats } from '@/components/sections/StatsSection/StatSection'
import { HomepageProcess } from '@/components/sections/ProcessSection/ProcessSection'
import { HomepageLocations } from '@/components/sections/ContactLocations/ContactLocations'
import { FAQComponent } from '@/components/sections/FAQSection/FAQSection'
import { WhyChooseUsComponent } from '@/components/sections/WhyChooseUs/WhyChooseUs'


export const metadata: Metadata = {
  title: 'Dr. Claudiu Corâiu - Chirurg Plastician Brașov | Reconstructia Mâinii și Antebrațului',
  description: 'Dr. Claudiu Corâiu, chirurg plastician specialist în reconstructia mâinii și antebrațului în Brașov. Microchirurgie reconstructivă, tratament arsuri, chirurgie plastică. Cabinet privat RMN Diagnostica și consultații Spitalul Județean Brașov.',
  keywords: [
    'chirurg plastician Brașov',
    'reconstructia mâinii Brașov',
    'reconstructia antebrațului',
    'Dr Claudiu Corâiu',
    'microchirurgie Brașov',
    'chirurgie mână Brașov',
    'tratament arsuri Brașov',
    'accident mână',
    'traumatism deget',
    'chirurg mână antebraț',
    'cabinet medical Brașov'
  ],
  openGraph: {
    title: 'Dr. Claudiu Corâiu - Chirurg Plastician Brașov | Specialist Reconstructia Mâinii',
    description: 'Specialist în chirurgie plastică și reconstructivă, microchirurgie mână și antebraț în Brașov.',
    url: 'https://doctorcoraiu.ro',
    images: ['/og-image.jpg'],
  },
}

export default function HomePage() {
  return (
      <Layout>
        {/* SEO Hidden Content */}
        <div className="sr-only">
          <h1>Dr. Claudiu Corâiu - Chirurg Plastician Brașov Specialist Reconstructia Mâinii și Antebrațului</h1>
          <p>Cabinet medical chirurgie plastică Brașov, microchirurgie reconstructivă, tratament arsuri, accident mână, traumatism deget, RMN Diagnostica, Spitalul Județean Brașov</p>
        </div>

        {/* Hero Section */}
        <HomepageHero />

        {/* About & Stats Section */}
        <HomepageStats />

        {/* Services Section */}
        <ServicesGrid
            showAllServicesLink={true}
            maxServices={6}
        />

        {/* Why Choose Us Section */}
        <WhyChooseUsComponent />

        {/* Process Section */}
        <HomepageProcess />

        {/* FAQ Section */}
        <FAQComponent />

        {/* Testimonials Section */}
        <Section background="medical-neutral" spacing="xl" containerProps={{ size: 'xl' }}>
          <div className="text-center mb-16">
            <Badge className="bg-medical-trust text-white mb-4">
              <Star className="h-4 w-4 mr-2" />
              Mărturii Pacienți
            </Badge>
            <Typography variant="h2" color="medical-primary" className="mb-6" weight="bold">
              Reconstructia Mâinii în Brașov - Experiențe Reale
            </Typography>
            <Typography variant="lead" color="medical-neutral" className="max-w-3xl mx-auto">
              Experiențele pacienților confirmă calitatea serviciilor oferite
            </Typography>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                text: "Două degete de la mâna dreaptă au fost amputate într-un accident cu motocicleta. Dr. Corâiu a ales vindecarea secundară dirijată și rezultatul este extraordinar. După 6 săptămâni, recuperarea este completă.",
                author: "Pacient Făgăraș",
                case: "Accident Muncă"
              },
              {
                text: "Mi-a salvat degetele mâinii după un accident casnic. Degetul făcut ferfeniță de cuțitul unui blender a fost reconstruit perfect. Dr. Corâiu are cu adevărat 'mâini de aur'!",
                author: "Pacient Brașov",
                case: "Accident Casnic"
              },
              {
                text: "Arsuri de gradul 3 și 4 pe multiple regiuni ale corpului. Grefele de piele aplicate de Dr. Corâiu au fost perfecte. Tratamentul și recuperarea merg foarte bine. Un medic de excepție!",
                author: "Pacient Brașov",
                case: "Tratament Arsuri"
              },
              {
                text: "Epiteliom bazocelular pe umăr excizat perfect. Intervenția a fost rapidă, fără durere, iar cicatricea este aproape invizibilă. Recomand cu încredere serviciile Dr. Corâiu!",
                author: "Pacient Brașov",
                case: "Tumor Cutanat"
              }
            ].map((testimonial, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <div className="flex text-medical-warning mb-4">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Typography variant="body" color="medical-neutral" className="mb-6 italic leading-relaxed group-hover:text-medical-neutral-dark transition-colors">
                    &#34;{testimonial.text}&#34;
                  </Typography>
                  <div className="space-y-2">
                    <Typography variant="small" color="medical-primary" weight="semibold">
                      {testimonial.author}
                    </Typography>
                    <Badge variant="outline" className="text-xs border-medical-secondary text-medical-secondary">
                      {testimonial.case}
                    </Badge>
                  </div>
                </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" className="border-medical-trust text-medical-trust hover:bg-medical-trust-light">
              <Link href="/marturii">
                Vezi Toate Mărturiile
                <ArrowRight className="h-5 w-5 ml-2" />
              </Link>
            </Button>
          </div>
        </Section>

        {/* Emergency CTA Section */}
        <Section background="medical-gradient" spacing="lg" className="relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative text-center">
            <Typography variant="h2" color="white" className="mb-4" weight="bold">
              Urgență Medicală?
            </Typography>
            <Typography variant="lead" color="white" className="mb-8 max-w-2xl mx-auto opacity-90">
              Pentru situații de urgență și traumatisme severe ale mâinii, sunați imediat.
              Răspundem 24/7 pentru cazuri critice.
            </Typography>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                  asChild
                  size="lg"
                  className="bg-medical-emergency hover:bg-medical-emergency/90 text-white text-lg px-8 py-4 shadow-xl"
              >
                <Link href="tel:+40723099768">
                  <Phone className="h-6 w-6 mr-2" />
                  Urgență: 0723.099.768
                </Link>
              </Button>
              <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-medical-primary backdrop-blur-sm bg-white/10"
              >
                <Link href="/contact">
                  <Calendar className="h-6 w-6 mr-2" />
                  Programare Planificată
                </Link>
              </Button>
            </div>
          </div>
        </Section>

        {/* Contact & Locations */}
        <HomepageLocations />

        {/* Final CTA */}
        <Section background="medical-primary" spacing="lg" className="text-center">
          <Typography variant="h2" color="white" className="mb-4" weight="bold">
            Începeți Procesul de Vindecare Astăzi
          </Typography>
          <Typography variant="lead" color="white" className="mb-8 max-w-2xl mx-auto opacity-90">
            Nu lăsați traumatismele să vă afecteze calitatea vieții.
            Contactați-ne pentru o consultație și un plan de tratament personalizat.
          </Typography>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
                asChild
                size="lg"
                className="bg-medical-secondary hover:bg-medical-secondary-dark text-white"
            >
              <Link href="/contact">
                <Calendar className="h-5 w-5 mr-2" />
                Programează Consultație
              </Link>
            </Button>
            <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-medical-primary"
            >
              <Link href="/servicii">
                <Heart className="h-5 w-5 mr-2" />
                Explorează Serviciile
              </Link>
            </Button>
          </div>
        </Section>

        {/* Structured Data for SEO */}
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "MedicalBusiness",
                "name": "Cabinet Medical Dr. Claudiu Corâiu",
                "description": "Chirurg plastician specialist în reconstructia mâinii și antebrațului în Brașov",
                "url": "https://doctorcoraiu.ro",
                "telephone": "+40723099768",
                "email": "contact@doctorcoraiu.ro",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "str Hermann Oberth nr 8, Clinica RMN Diagnostica",
                  "addressLocality": "Brașov",
                  "addressRegion": "Brașov",
                  "postalCode": "500297",
                  "addressCountry": "RO"
                },
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": "45.6427",
                  "longitude": "25.5887"
                },
                "openingHours": ["Mo-Fr 08:00-18:00"],
                "priceRange": "$",
                "medicalSpecialty": ["Plastic Surgery", "Reconstructive Surgery", "Hand Surgery", "Microsurgery"],
                "physician": {
                  "@type": "Physician",
                  "name": "Dr. Claudiu Corâiu",
                  "medicalSpecialty": ["Chirurgie Plastică", "Microchirurgie Reconstructivă", "Chirurgia Mâinii"],
                  "worksFor": {
                    "@type": "MedicalOrganization",
                    "name": "Spitalul Clinic Județean de Urgență Brașov"
                  }
                },
                "hasOfferCatalog": {
                  "@type": "OfferCatalog",
                  "name": "Servicii Chirurgie Plastică",
                  "itemListElement": [
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "MedicalProcedure",
                        "name": "Reconstructia Mâinii și Antebrațului",
                        "description": "Microchirurgie reconstructivă pentru traumatisme mână și antebraț"
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "MedicalProcedure",
                        "name": "Tratament Arsuri",
                        "description": "Tratament chirurgical al arsurilor cu grefe de piele"
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "MedicalProcedure",
                        "name": "Chirurgie Tumori Cutanate",
                        "description": "Excizia tumorilor cutanate cu reconstrucție plastică"
                      }
                    }
                  ]
                },
                "aggregateRating": {
                  "@type": "AggregateRating",
                  "ratingValue": "5",
                  "reviewCount": "50",
                  "bestRating": "5",
                  "worstRating": "1"
                }
              })
            }}
        />
      </Layout>
  )
}