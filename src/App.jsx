import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import PlansPage from './pages/PlansPage';
import PlatformPage from './pages/PlatformPage';
import HowItWorksPage from './pages/HowItWorksPage';
import AppSecPage from './pages/AppSecPage';
import SolutionsPage, { SolutionDetailPage } from './pages/SolutionsPage';
import ServicesPage from './pages/ServicesPage';
import AssurancePage from './pages/AssurancePage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import TrustPage from './pages/TrustPage';
import TermsPage from './pages/TermsPage';
import CookiesPage from './pages/CookiesPage';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="zpilot-cloud" element={<PlatformPage />} />
        <Route path="zpilot-cloud/onboarding" element={<HowItWorksPage />} />
        <Route path="zpilot-cloud/appsec-governance" element={<AppSecPage />} />
        <Route path="plans" element={<PlansPage />} />
        <Route path="solutions" element={<SolutionsPage />} />
        <Route path="solutions/:slug" element={<SolutionDetailPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="assurance" element={<AssurancePage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="trust" element={<TrustPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="cookies" element={<CookiesPage />} />
        {/* Redirects from earlier URLs */}
        <Route path="platform" element={<Navigate to="/zpilot-cloud" replace />} />
        <Route path="platform/how-it-works" element={<Navigate to="/zpilot-cloud/onboarding" replace />} />
        <Route path="platform/appsec-governance" element={<Navigate to="/zpilot-cloud/appsec-governance" replace />} />
        <Route path="editions" element={<Navigate to="/plans" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
