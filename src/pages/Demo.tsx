import { useEffect } from 'react'
import { usePageMeta } from '../hooks/usePageMeta'
import { Link } from 'react-router-dom'
import { MessageSquare, Car, Stethoscope, ArrowRight, ArrowLeft } from 'lucide-react'

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    gtag?: (...args: unknown[]) => void
  }
}

export const demos = [
  {
    slug: 'concesionaria-usados',
    title: 'Concesionario de Autos',
    description: 'Agente de atención al cliente para concesionarios de autos usados. Responde consultas, busca vehículos en el inventario y agenda visitas al local.',
    highlights: ['Búsqueda inteligente de inventario', 'Nunca revela precios', 'Recolecta datos del cliente', 'Comparte ubicación del local'],
    icon: Car,
    color: 'bg-amber-500',
    url: 'https://used-cars-chatbot-production.up.railway.app',
  },
  {
    slug: 'consultorio-dental',
    title: 'Consultorio Dental',
    description: 'Recepcionista virtual para consultorios odontológicos. Atiende pacientes por WhatsApp, agenda turnos y maneja cancelaciones de forma natural.',
    highlights: ['Agenda turnos automáticamente', 'Consulta disponibilidad en tiempo real', 'Manejo de obras sociales', 'Tono cálido y profesional'],
    icon: Stethoscope,
    color: 'bg-sky-500',
    url: 'https://dental-chatbot-api-production.up.railway.app',
  },
]

export function DemoListPage() {
  usePageMeta(
    'Demos — Agentes de IA en vivo',
    'Probá nuestros agentes de IA en vivo. Chatbots inteligentes para distintas industrias.',
    'https://companies.devsextension.com/images/og-demos.jpg'
  )

  return (
    <section className="mx-auto max-w-6xl px-4 pt-28 pb-16 md:px-6 md:pt-36 md:pb-24">
      <div className="mb-12 text-center md:mb-16">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm text-muted-foreground">
          <MessageSquare size={14} />
          Demos en vivo
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          Probá nuestros agentes de IA
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Cada demo es un chatbot real funcionando con inteligencia artificial.
          Escribile como si fueras un cliente y vé cómo responde.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {demos.map((demo) => (
          <DemoCard key={demo.slug} demo={demo} />
        ))}
      </div>

      <div className="mt-16 rounded-xl border border-border bg-muted p-8 text-center md:p-12">
        <h2 className="text-xl font-bold text-foreground md:text-2xl">
          ¿Querés uno para tu negocio?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
          Creamos agentes personalizados para cualquier industria. Conectados a WhatsApp, tu sistema de turnos, inventario o lo que necesites.
        </p>
        <a
          href="/#contacto"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Hablemos
          <ArrowRight size={16} />
        </a>
      </div>
    </section>
  )
}

function DemoCard({ demo }: { demo: typeof demos[number] }) {
  const Icon = demo.icon

  return (
    <div className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-lg md:p-8">
      <div className="mb-4 flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${demo.color} text-white`}>
          <Icon size={20} />
        </div>
        <h3 className="text-lg font-bold text-foreground md:text-xl">{demo.title}</h3>
      </div>

      <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
        {demo.description}
      </p>

      <ul className="mb-6 space-y-2">
        {demo.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2 text-sm text-foreground">
            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-foreground/40" />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <Link
          to={`/demos/${demo.slug}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Probar demo
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )
}

export function DemoDetailPage({ slug }: { slug: string }) {
  const demo = demos.find((d) => d.slug === slug)

  usePageMeta(
    demo ? `Demo: ${demo.title}` : 'Demo',
    demo?.description || ''
  )

  useEffect(() => {
    if (demo) {
      // Ver una demo es interés, no contacto: "Contact" queda solo para el clic a WhatsApp.
      window.fbq?.('track', 'ViewContent', { content_name: demo.title, content_category: 'demo' })
      window.gtag?.('event', 'conversion', {
        send_to: 'AW-18595853330/KwIECOmEssEdEJLomKNF',
      })
      window.gtag?.('event', 'contact', {
        event_category: 'demo',
        event_label: demo.title,
      })
    }
  }, [demo])

  if (!demo) {
    return (
      <section className="mx-auto max-w-6xl px-4 pt-28 pb-16 text-center md:px-6 md:pt-36">
        <h1 className="text-2xl font-bold text-foreground">Demo no encontrada</h1>
        <Link to="/demos" className="mt-4 inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
          <ArrowLeft size={16} /> Volver a demos
        </Link>
      </section>
    )
  }

  const Icon = demo.icon

  return (
    <section className="flex h-screen flex-col pt-16">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border bg-card px-4 py-3 md:px-6">
        <Link to="/demos" className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft size={16} />
          <span className="hidden sm:inline">Demos</span>
        </Link>
        <div className="h-5 w-px bg-border" />
        <div className={`flex h-7 w-7 items-center justify-center rounded-md ${demo.color} text-white`}>
          <Icon size={14} />
        </div>
        <span className="text-sm font-medium text-foreground">{demo.title}</span>
        <span className="ml-auto hidden text-xs text-muted-foreground sm:inline">Demo con IA en vivo</span>
      </div>

      {/* Chat iframe */}
      <iframe
        src={demo.url}
        title={`Demo: ${demo.title}`}
        className="flex-1 w-full border-0"
        allow="clipboard-write"
      />
    </section>
  )
}
