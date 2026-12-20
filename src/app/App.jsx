import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './ThemeProvider'
import ErrorBoundary from '../components/layout/ErrorBoundary'
import Layout from '../components/layout/Layout'
import AppRoutes from './routes'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Layout>
          <ErrorBoundary>
            <AppRoutes />
          </ErrorBoundary>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  )
}
