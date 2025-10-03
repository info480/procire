"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Droplets, Wind, SprayCan as Spray, Brush } from "lucide-react"
import { useState, useEffect } from "react"
import { getTranslations, type Locale } from "@/lib/i18n"

const serviceIcons = {
  regular: Sparkles,
  floor: Brush,
  windows: Droplets,
  carpets: Wind,
  pressure: Spray,
}

const serviceImages = [
  "/professional-office-cleaning.png",
  "/floor-stripping-and-waxing-service.jpg",
  "/window-washing-service-high-rise.jpg",
  "/carpet-deep-cleaning-service.jpg",
  "/pressure-washing-exterior-building.jpg",
]

export function ServicesSection() {
  const [locale, setLocale] = useState<Locale>("fr")
  const t = getTranslations(locale)

  useEffect(() => {
    const handleLocaleChange = (e: CustomEvent) => {
      setLocale(e.detail)
    }
    window.addEventListener("localeChange", handleLocaleChange as EventListener)
    return () => window.removeEventListener("localeChange", handleLocaleChange as EventListener)
  }, [])

  const services = [
    {
      key: "regular",
      icon: serviceIcons.regular,
      image: serviceImages[0],
    },
    {
      key: "floor",
      icon: serviceIcons.floor,
      image: serviceImages[1],
    },
    {
      key: "windows",
      icon: serviceIcons.windows,
      image: serviceImages[2],
    },
    {
      key: "carpets",
      icon: serviceIcons.carpets,
      image: serviceImages[3],
    },
    {
      key: "pressure",
      icon: serviceIcons.pressure,
      image: serviceImages[4],
    },
  ]

  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">{t.services.title}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">{t.services.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            const serviceData = t.services[service.key as keyof typeof t.services] as {
              title: string
              description: string
            }

            return (
              <Card
                key={service.key}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={serviceData.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm p-3 rounded-lg">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {serviceData.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{serviceData.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
