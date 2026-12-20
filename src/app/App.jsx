import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './ThemeProvider'
import { PaletteProvider } from './PaletteProvider'
import ErrorBoundary from '../components/layout/ErrorBoundary'
import Layout from '../components/layout/Layout'
import TransitionManager from './TransitionManager'
import CommandPalette from '../features/palette/CommandPalette'
import AppRoutes from './routes'

export default function App() {
  return (
    <ThemeProvider>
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
    </ThemeProvider>
  )
}
