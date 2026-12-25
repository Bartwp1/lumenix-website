import { ViteReactSSG } from 'vite-react-ssg'
import App from './App'
import ContentPage from './pages/ContentPage'
import CostCalculatorPage from './pages/CostCalculatorPage'
import HomePage from './pages/HomePage'
import LegalPage from './pages/LegalPage'
import ResourcesPage from './pages/ResourcesPage'
import NotFoundPage from './pages/NotFoundPage'
import { pageContents } from './content/pages'
import './index.css'

const contentRoutes = pageContents.map((page) => ({
  path: page.path,
  element: <ContentPage page={page} />,
}))

export const createRoot = ViteReactSSG({
  routes: [
    {
      path: '/',
      element: <App />,
      children: [
        { index: true, element: <HomePage /> },
        ...contentRoutes,
        { path: 'after-commission-savings-calculator/', element: <CostCalculatorPage /> },
        { path: 'resources/', element: <ResourcesPage /> },
        { path: 'privacy/', element: <LegalPage type="privacy" /> },
        { path: 'terms/', element: <LegalPage type="terms" /> },
        { path: '404/', element: <NotFoundPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
})
