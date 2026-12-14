"use client"
import { useEffect } from "react"

// Registra los clics en WhatsApp, teléfono y email como eventos de contacto.
export default function ContactTracking() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]")
      const href = link?.getAttribute("href") ?? ""
      const method = href.includes("wa.me")
        ? "whatsapp"
        : href.startsWith("tel:")
          ? "telefono"
          : href.startsWith("mailto:")
            ? "email"
            : null
      if (!method) return

      const w = window as any
      w.fbq?.("track", "Contact", { method })
      w.gtag?.("event", "contact", { method })
    }

    document.addEventListener("click", handleClick, true)
    return () => document.removeEventListener("click", handleClick, true)
  }, [])

  return null
}
