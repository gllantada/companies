import { useEffect, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { ChatWidget } from './components/ChatWidget'
import { HomePage } from './pages/Home'

const DesarrolloWebPage = lazy(() => import('./pages/DesarrolloWeb').then(m => ({ default: m.DesarrolloWebPage })))
const AutomatizacionesPage = lazy(() => import('./pages/Automatizaciones').then(m => ({ default: m.AutomatizacionesPage })))
const DemoListPage = lazy(() => import('./pages/Demo').then(m => ({ default: m.DemoListPage })))
const DemoDetailPage = lazy(() => import('./pages/Demo').then(m => ({ default: m.DemoDetailPage })))
const PrivacyPage = lazy(() => import('./pages/Privacy').then(m => ({ default: m.PrivacyPage })))
const GeoPilarPage = lazy(() => import('./pages/GeoPilar').then(m => ({ default: m.GeoPilarPage })))
const GeoZonaNortePage = lazy(() => import('./pages/GeoPilar').then(m => ({ default: m.GeoZonaNortePage })))
const BlogPage = lazy(() => import('./pages/Blog').then(m => ({ default: m.BlogPage })))
const BlogArticlePage = lazy(() => import('./pages/BlogArticle').then(m => ({ default: m.BlogArticlePage })))
const AgentesConsultoriosPage = lazy(() => import('./pages/AgentesConsultorios').then(m => ({ default: m.AgentesConsultoriosPage })))
const AgentesConsultoriosMedicosPage = lazy(() => import('./pages/AgentesConsultoriosMedicos').then(m => ({ default: m.AgentesConsultoriosMedicosPage })))
const AgentesConcesionariasPage = lazy(() => import('./pages/AgentesConcesionarias').then(m => ({ default: m.AgentesConcesionariasPage })))
const AgentesEmpresasPage = lazy(() => import('./pages/AgentesEmpresas').then(m => ({ default: m.AgentesEmpresasPage })))

function RedirectPreservingParams({ to }: { to: string }) {
  const { search, hash } = useLocation()
  return <Navigate to={`${to}${search}${hash}`} replace />
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={null}>
      <Routes>
        {/* Demo detail: fullscreen, no navbar/footer */}
        <Route path="/demos/concesionaria-usados" element={<DemoDetailPage slug="concesionaria-usados" />} />
        <Route path="/demos/consultorio-dental" element={<DemoDetailPage slug="consultorio-dental" />} />
        <Route path="/demos/inmobiliaria" element={<DemoDetailPage slug="inmobiliaria" />} />

        {/* Regular pages with navbar/footer */}
        <Route path="*" element={
          <div className="min-h-screen bg-background">
            <Navbar />
            <main>
              <Suspense fallback={null}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/desarrollo-web" element={<DesarrolloWebPage />} />
                  <Route path="/automatizaciones" element={<AutomatizacionesPage />} />
                  <Route path="/agentes-ia-consultorios-odontologicos" element={<AgentesConsultoriosPage />} />
                  <Route path="/agentes-ia-consultorios-medicos" element={<AgentesConsultoriosMedicosPage />} />
                  <Route path="/agentes-ia-concesionarias-autos" element={<AgentesConcesionariasPage />} />
                  <Route path="/agentes-ia-para-empresas" element={<AgentesEmpresasPage />} />
                  <Route path="/desarrollo-web-pilar" element={<GeoPilarPage />} />
                  <Route path="/desarrollo-web-zona-norte" element={<GeoZonaNortePage />} />
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/blog/:slug" element={<BlogArticlePage />} />
                  <Route path="/demos" element={<DemoListPage />} />
                  <Route path="/privacidad" element={<PrivacyPage />} />
                  <Route path="/whatsapp/asistente-ia" element={<RedirectPreservingParams to="/agentes-ia-para-empresas" />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
            <ChatWidget />
          </div>
        } />
      </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
