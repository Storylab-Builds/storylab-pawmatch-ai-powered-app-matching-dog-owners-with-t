import { HashRouter } from 'react-router-dom'
import AppRouter from './router'
import { AppProvider } from './context/AppContext'
import ScrollToTop from './components/ScrollToTop'
import ErrorBoundary from './components/ErrorBoundary'

function App() {
  return (
    <HashRouter>
      <AppProvider>
        <ErrorBoundary>
          <ScrollToTop />
          <div className="min-h-screen bg-background text-text font-body">
            <AppRouter />
          </div>
        </ErrorBoundary>
      </AppProvider>
    </HashRouter>
  )
}

export default App
