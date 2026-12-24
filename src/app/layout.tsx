import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://leo-alpha-cm.vercel.app"),
  title: "LEO Clube Alpha de Campo Mourão | Liderança, Amizade e Impacto",
  description:
    "Espaço oficial do LEO Clube Alpha de Campo Mourão (12 a 18 anos). Faça amizades, desenvolva liderança na prática e participe de ações sociais com o apoio do Lions Clube.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://leo-alpha-cm.vercel.app/",
    title: "LEO Clube Alpha de Campo Mourão | Liderança, Amizade e Impacto",
    description:
      "Espaço oficial do LEO Clube Alpha de Campo Mourão (12 a 18 anos). Faça amizades, desenvolva liderança na prática e participe de ações sociais com o apoio do Lions Clube.",
    images: [
      {
        url: "/og-image.jpg?v=2",
        width: 1344,
        height: 756,
        alt: "LEO Clube Alpha de Campo Mourão — Faça amigos, lidere e transforme a comunidade",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LEO Clube Alpha de Campo Mourão | Liderança, Amizade e Impacto",
    description:
      "Espaço oficial do LEO Clube Alpha de Campo Mourão (12 a 18 anos). Faça amizades, desenvolva liderança na prática e participe de ações sociais com o apoio do Lions Clube.",
    images: ["/og-image.jpg?v=2"],
  },
}

export const viewport: Viewport = {
  themeColor: "#800020",
  colorScheme: "light",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === "production" ? <Analytics /> : null}
      </body>
    </html>
  )
}
