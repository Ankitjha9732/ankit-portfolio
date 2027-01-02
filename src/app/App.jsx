import { BrowserRouter } from 'react-router-dom'
import { PaletteProvider } from './PaletteProvider'
import ErrorBoundary from '../components/layout/ErrorBoundary'
import Layout from '../components/layout/Layout'
import TransitionManager from './TransitionManager'
import CommandPalette from '../features/palette/CommandPalette'
import AppRoutes from './routes'

export default function App() {
  return (
    <BrowserRouter>
      <PaletteProvider>
        <Layout>
          <ErrorBoundary>
            <TransitionManager>
              <AppRoutes />
            </TransitionManager>
          </ErrorBoundary>
        </Layout>
        <CommandPalette />
      </PaletteProvider>
    </BrowserRouter>
  )
}
