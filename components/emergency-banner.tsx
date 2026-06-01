import { Phone } from "lucide-react"

export function EmergencyBanner() {
  return (
    <div className="bg-[#1e3a5f] px-4 py-2">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
        </span>
        <a
          href="tel:+542615132147"
          className="flex items-center gap-2 text-sm font-medium text-white transition-opacity hover:opacity-80"
        >
          <Phone className="h-4 w-4" />
          <span>Emergencias industriales 24/7 — +54 261 513 2147</span>
        </a>
      </div>
    </div>
  )
}
