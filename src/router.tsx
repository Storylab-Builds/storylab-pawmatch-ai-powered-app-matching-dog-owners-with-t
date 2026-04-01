import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import PageTransition from './components/PageTransition'
import LoadingFallback from './components/LoadingFallback'

// Route-level code splitting with React.lazy
const HomePage = lazy(() => import('./pages/HomePage'))
const SearchPage = lazy(() => import('./pages/SearchPage'))
const SitterProfilePage = lazy(() => import('./pages/SitterProfilePage'))
const DogProfilePage = lazy(() => import('./pages/DogProfilePage'))
const BookingPage = lazy(() => import('./pages/BookingPage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function AppRouter() {
  return (
    <MainLayout>
      <Suspense fallback={<LoadingFallback />}>
        <PageTransition>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/sitter/:id" element={<SitterProfilePage />} />
            <Route path="/dog-profile" element={<DogProfilePage />} />
            <Route path="/dog-profile/:id" element={<DogProfilePage />} />
            <Route path="/booking/:sitterId" element={<BookingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </PageTransition>
      </Suspense>
    </MainLayout>
  )
}
