"use client"

import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"
import { useState } from "react"

export function LanguageSwitcher() {
  const [locale, setLocale] = useState<"fr" | "en">("fr")

  const toggleLocale = () => {
    const newLocale = locale === "fr" ? "en" : "fr"
    setLocale(newLocale)
    // Dispatch custom event for locale change
    window.dispatchEvent(new CustomEvent("localeChange", { detail: newLocale }))
  }

  return (
    <Button variant="ghost" size="sm" onClick={toggleLocale} className="gap-2" aria-label="Change language">
      <Globe className="h-4 w-4" />
      <span className="font-medium">{locale.toUpperCase()}</span>
    </Button>
  )
}
