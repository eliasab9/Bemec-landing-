"use client"

import { useState } from "react"
import { CheckCircle2 } from "lucide-react"

export function QuickQuoteForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("loading")

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch("https://formsubmit.co/ajax/eagustin@bemec.ar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          nombre: formData.get("nombre"),
          telefono: formData.get("telefono"),
          equipo: formData.get("equipo"),
          _subject: "Nueva cotización rápida desde BEMEC.ar",
        }),
      })

      if (response.ok) {
        setStatus("success")
        form.reset()
      } else {
        setStatus("idle")
      }
    } catch {
      setStatus("idle")
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <CheckCircle2 className="mb-4 h-12 w-12 text-green-500" />
        <h3 className="mb-2 text-xl font-bold">¡Solicitud enviada!</h3>
        <p className="text-muted-foreground">Te contactaremos a la brevedad.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="nombre" className="text-sm font-medium text-muted-foreground">
          Nombre
        </label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          required
          placeholder="Tu nombre"
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="telefono" className="text-sm font-medium text-muted-foreground">
          Teléfono
        </label>
        <input
          id="telefono"
          name="telefono"
          type="tel"
          required
          placeholder="261 xxx xxxx"
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="equipo" className="text-sm font-medium text-muted-foreground">
          Tipo de equipo
        </label>
        <select
          id="equipo"
          name="equipo"
          required
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        >
          <option value="">Seleccioná una opción</option>
          <option value="Motor eléctrico">Motor eléctrico</option>
          <option value="Electrobomba">Electrobomba</option>
          <option value="Reductor de velocidad">Reductor de velocidad</option>
          <option value="Otro">Otro</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "loading" ? (
          <span className="flex items-center justify-center gap-2">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
            Enviando...
          </span>
        ) : (
          "Solicitar cotización"
        )}
      </button>
    </form>
  )
}
