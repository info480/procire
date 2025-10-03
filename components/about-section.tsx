"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Clock, Users } from "lucide-react"
import { useState, useEffect } from "react"
import { getTranslations, type Locale } from "@/lib/i18n"

export function AboutSection() {
  const [locale, setLocale] = useState<Locale>("fr")
  const t = getTranslations(locale)

  useEffect(() => {
    const handleLocaleChange = (e: CustomEvent) => {
      setLocale(e.detail)
    }
    window.addEventListener("localeChange", handleLocaleChange as EventListener)
    return () => window.removeEventListener("localeChange", handleLocaleChange as EventListener)
  }, [])

  const values = [
    {
      icon: Award,
      title: t.about.values.quality.title,
      description: t.about.values.quality.description,
    },
    {
      icon: Clock,
      title: t.about.values.reliability.title,
      description: t.about.values.reliability.description,
    },
    {
      icon: Users,
      title: t.about.values.expertise.title,
      description: t.about.values.expertise.description,
    },
  ]

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="animate-in fade-in slide-in-from-left-4 duration-700">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">{t.about.title}</h2>
              <p className="text-xl text-muted-foreground mb-4 text-pretty leading-relaxed">{t.about.subtitle}</p>
              <p className="text-lg text-foreground/80 text-pretty leading-relaxed">{t.about.description}</p>
            </div>
            <div className="relative animate-in fade-in slide-in-from-right-4 duration-700">
              <img src="/professional-cleaning-team.png" alt="PROCIRE team" className="rounded-lg shadow-2xl" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card
                  key={value.title}
                  className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
