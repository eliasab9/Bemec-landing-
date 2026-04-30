"use client"
import { useEffect } from "react"

export default function ChatbotWidget() {
  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://backend-production-ac85.up.railway.app/widget/widget.js"
    script.setAttribute("data-key", "aiden_pub_7e9037827d17406dc8aeaa480bb416de")
    script.setAttribute("data-position", "bottom-right")
    script.async = true
    document.body.appendChild(script)
    return () => {
      document.body.removeChild(script)
    }
  }, [])
  return null
}
