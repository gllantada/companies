import { useEffect } from 'react'
import { usePageMeta } from '../hooks/usePageMeta'
import { Link } from 'react-router-dom'
import { Car, Stethoscope, Building2, ArrowRight, ArrowLeft } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { trackWhatsAppClick } from '../lib/tracking'

export const demos = [
  {
    slug: 'concesionaria-usados',
    title: 'Concesionaria de autos',
    label: 'Atención comercial',
    icon: Car,
    color: 'bg-amber-500',
    url: 'https://used-cars-chatbot-production.up.railway.app',
    chat: [
      { from: 'user', text: 'Busco una camioneta SUV automática' },
      { from: 'bot', text: 'Tenemos varias opciones! Te cuento las que hay disponibles en SUV automáticas...' },
      { from: 'user', text: '¿Qué precio tiene la Tracker?' },
      { from: 'bot', text: 'Los valores los charlamos presencialmente. ¿Querés agendar una visita al salón?' },
    ],
  },
  {
    slug: 'consultorio-dental',
    title: 'Consultorio dental',
    label: 'Recepcionista virtual',
    icon: Stethoscope,
    color: 'bg-sky-500',
    url: 'https://dental-chatbot-api-production.up.railway.app',
    chat: [
      { from: 'user', text: 'Necesito un turno para limpieza' },
      { from: 'bot', text: 'Tenemos turnos esta semana. ¿Te queda mejor martes 10:00 o jueves 16:30?' },
      { from: 'user', text: 'El jueves me viene bien' },
      { from: 'bot', text: 'Perfecto, quedás agendado jueves 16:30. ¿Tenés obra social?' },
    ],
  },
  {
    slug: 'inmobiliaria',
    title: 'Inmobiliaria',
    label: 'Asesor de propiedades',
    icon: Building2,
    color: 'bg-emerald-500',
    url: 'https://real-estate-demo-production-7bd84f60.up.railway.app',
    chat: [
      { from: 'user', text: 'Busco un 2 ambientes en Palermo' },
      { from: 'bot', text: 'Tengo opciones! Un 2amb en Palermo Hollywood, 50m2, USD 650/mes con balcón terraza.' },
      { from: 'user', text: '¿Tiene expensas?' },
      { from: 'bot', text: '$90.000 de expensas. ¿Querés coordinar una visita?' },
    ],
  },
]

export function DemoListPage() {
  usePageMeta(
    'Demos — Agentes de IA en vivo',
    'Probá nuestros agentes de IA en vivo. Chatbots inteligentes para distintas industrias.',
    'https://companies.devsextension.com/images/og-demos.jpg'
  )
  useScrollReveal()

  return (
    <div className="demo-page">
      {/* Hero — Banner posture: compact head, demos visible at 1280×800 */}
      <section className="mx-auto max-w-[1312px] px-6 pt-28 md:px-16 md:pt-36">
        <h1 className="demo-display" style={{ textWrap: 'balance' }}>
          Probalos en vivo
        </h1>
        <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-muted-foreground" style={{ textWrap: 'pretty' }}>
          Agentes de IA reales que buscan en inventarios, agendan turnos y responden consultas. Escribiles como si fueras un cliente.
        </p>
      </section>

      {/* Demos — 3 structured panels, the page body */}
      <section className="scroll-reveal mx-auto max-w-[1312px] px-6 pt-12 pb-20 md:px-16 md:pt-16 md:pb-28">
        <div className="scroll-reveal-stagger grid gap-5 md:grid-cols-3">
          {demos.map((demo) => (
            <DemoCard key={demo.slug} demo={demo} />
          ))}
        </div>
      </section>

      {/* CTA band — ink surface for authority */}
      <section className="demo-band-ink">
        <div className="mx-auto flex max-w-[1312px] flex-col items-start gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between md:px-16 md:py-20">
          <div>
            <h2 className="text-xl font-bold md:text-2xl" style={{ textWrap: 'balance' }}>
              ¿Querés uno para tu negocio?
            </h2>
            <p className="mt-2 max-w-[45ch] text-sm leading-relaxed opacity-70" style={{ textWrap: 'pretty' }}>
              Lo adaptamos a tu industria. Conectado a WhatsApp, tu sistema de turnos, inventario o lo que necesites.
            </p>
          </div>
          <a
            href="https://wa.me/5491177434176?text=Hola%2C%20vi%20las%20demos%20y%20quiero%20saber%20m%C3%A1s"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('demos_cta')}
            className="demo-btn-on-ink"
          >
            Escribinos por WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}

function DemoCard({ demo }: { demo: typeof demos[number] }) {
  return (
    <Link
      to={`/demos/${demo.slug}`}
      className="demo-panel group"
    >
      {/* Panel header — industry accent + label */}
      <div className="flex items-center gap-3 border-b border-border px-5 py-3">
        <span className={`inline-block h-2.5 w-2.5 shrink-0 rounded-sm ${demo.color}`} />
        <span className="text-sm font-semibold text-foreground">{demo.title}</span>
        <span className="ml-auto text-xs text-muted-foreground">{demo.label}</span>
      </div>

      {/* Chat conversation — the signature */}
      <div className="flex flex-1 flex-col gap-3 px-5 py-5">
        {demo.chat.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <p className={`demo-bubble ${msg.from === 'user' ? 'demo-bubble--user' : 'demo-bubble--bot'}`}>
              {msg.text}
            </p>
          </div>
        ))}
      </div>

      {/* Panel footer — the action */}
      <div className="flex items-center justify-between border-t border-border px-5 py-3.5">
        <span className="text-xs font-medium text-muted-foreground transition-colors duration-150 group-hover:text-foreground">
          Probar demo
        </span>
        <ArrowRight size={14} className="text-muted-foreground transition-transform duration-150 group-hover:translate-x-1 group-hover:text-foreground" />
      </div>
    </Link>
  )
}

export function DemoDetailPage({ slug }: { slug: string }) {
  const demo = demos.find((d) => d.slug === slug)

  usePageMeta(
    demo ? `Demo: ${demo.title}` : 'Demo',
    demo?.label || ''
  )

  useEffect(() => {
    if (demo) {
      window.fbq?.('track', 'ViewContent', { content_name: demo.title, content_category: 'demo' })
      window.gtag?.('event', 'demo_view', {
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
        <div className={`flex h-7 w-7 items-center justify-center rounded-md text-white ${demo.color}`}>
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
