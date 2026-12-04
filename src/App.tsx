import { useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import InicioScreen from './screens/InicioScreen'
import ReportarScreen from './screens/ReportarScreen'
import ResumenScreen from './screens/ResumenScreen'
import ConfirmacionScreen from './screens/ConfirmacionScreen'
import MisReportesScreen from './screens/MisReportesScreen'
import DetalleScreen from './screens/DetalleScreen'
import AyudaScreen from './screens/AyudaScreen'

function IrArriba() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

function App() {
  return (
    <AppProvider>
      <HashRouter>
        <IrArriba />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<InicioScreen />} />
            <Route path="/reportar" element={<ReportarScreen />} />
            <Route path="/resumen" element={<ResumenScreen />} />
            <Route path="/confirmacion" element={<ConfirmacionScreen />} />
            <Route path="/reportes" element={<MisReportesScreen />} />
            <Route path="/detalle/:codigo" element={<DetalleScreen />} />
            <Route path="/ayuda" element={<AyudaScreen />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppProvider>
  )
}

export default App
