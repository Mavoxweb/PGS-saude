import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import PageLayout from '@components/layout/PageLayout'
import { AppProvider } from '@context/AppContext'

// Lazy-loaded pages for code splitting
const HomePage = lazy(() => import('@pages/Home'))
const EmpresaPage = lazy(() => import('@pages/Empresa'))
const ServicosPage = lazy(() => import('@pages/Servicos'))
const BlogPage = lazy(() => import('@pages/Blog'))
const BlogPostPage = lazy(() => import('@pages/Blog/BlogPost'))
const ContatoPage = lazy(() => import('@pages/Contato'))

// Loading fallback
function PageLoader() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-[var(--color-primary)] border-t-transparent animate-spin" />
        <span className="text-sm text-[var(--color-text-muted)] font-medium">Carregando...</span>
      </div>
    </div>
  )
}

// Route wrapper with layout
function LayoutRoute({ children }) {
  return (
    <AppProvider>
      <PageLayout>
        <Suspense fallback={<PageLoader />}>{children}</Suspense>
      </PageLayout>
    </AppProvider>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <LayoutRoute>
        <HomePage />
      </LayoutRoute>
    ),
  },
  {
    path: '/empresa',
    element: (
      <LayoutRoute>
        <EmpresaPage />
      </LayoutRoute>
    ),
  },
  {
    path: '/servicos',
    element: (
      <LayoutRoute>
        <ServicosPage />
      </LayoutRoute>
    ),
  },
  {
    path: '/servicos/:serviceId',
    element: (
      <LayoutRoute>
        <ServicosPage />
      </LayoutRoute>
    ),
  },
  {
    path: '/blog',
    element: (
      <LayoutRoute>
        <BlogPage />
      </LayoutRoute>
    ),
  },
  {
    path: '/blog/:slug',
    element: (
      <LayoutRoute>
        <BlogPostPage />
      </LayoutRoute>
    ),
  },
  {
    path: '/contato',
    element: (
      <LayoutRoute>
        <ContatoPage />
      </LayoutRoute>
    ),
  },
  // Fallback redirect
  {
    path: '*',
    element: (
      <LayoutRoute>
        <HomePage />
      </LayoutRoute>
    ),
  },
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}
