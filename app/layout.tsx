import type React from "react"
import type { Metadata } from "next"
import Script from "next/script"
import ChatbotWidget from "./components/ChatbotWidget"
import ContactTracking from "./components/ContactTracking"
import { Changa } from "next/font/google"
import "./globals.css"

const changa = Changa({
  variable: "--font-changa",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "BEMEC S.A. | Soluciones Electromecánicas",
  description:
    "Venta, reparación y mantenimiento de motores eléctricos y electrobombas. Más de 30 años de experiencia en Mendoza, Argentina.",
  openGraph: {
    title: "BEMEC S.A. | Soluciones Electromecánicas",
    description: "Calidad, rapidez y confiabilidad en soluciones electromecánicas.",
    type: "website",
    locale: "es_AR",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={changa.variable}>
      <head>
        <Script
          id="linkedin-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              _linkedin_partner_id = "9125585";
              window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
              window._linkedin_data_partner_ids.push(_linkedin_partner_id);
            `,
          }}
        />
        <Script
          id="linkedin-insight"
          src="https://snap.licdn.com/li.lms-analytics/insight.min.js"
          strategy="afterInteractive"
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src="https://px.ads.linkedin.com/collect/?pid=9125585&fmt=gif"
          />
        </noscript>
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '4566607380259879');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src="https://www.facebook.com/tr?id=4566607380259879&ev=PageView&noscript=1"
          />
        </noscript>
        <Script
          id="google-analytics-src"
          src="https://www.googletagmanager.com/gtag/js?id=G-MR0BXFT4PK"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-MR0BXFT4PK');
              gtag('config', 'AW-18638644237');
            `,
          }}
        />
      </head>
      <body className="antialiased">
        {children}
        <ContactTracking />
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script
          src="https://backend-production-ac85.up.railway.app/widget/widget.js"
          data-assistant-id="c319b840-159a-449d-9b06-2b0e14a61055"
          data-key="aiden_pub_7e9037827d17406dc8aeaa480bb416de"
          data-position="bottom-right"
        />
      </body>
    </html>
  )
}
