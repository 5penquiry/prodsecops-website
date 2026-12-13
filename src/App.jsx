import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import PilotPage from './pages/PilotPage';
import HowItWorksPage from './pages/HowItWorksPage';
import PackagesPage from './pages/PackagesPage';
import SolutionsPage, { SolutionDetailPage } from './pages/SolutionsPage';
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
        <Route path="pilot" element={<PilotPage />} />
        <Route path="how-it-works" element={<HowItWorksPage />} />
        <Route path="packages" element={<PackagesPage />} />
        <Route path="solutions" element={<SolutionsPage />} />
        <Route path="solutions/:slug" element={<SolutionDetailPage />} />
        <Route path="assurance" element={<AssurancePage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="trust" element={<TrustPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="cookies" element={<CookiesPage />} />
        {/* Redirects from earlier site versions */}
        <Route path="plans" element={<Navigate to="/packages" replace />} />
        <Route path="editions" element={<Navigate to="/packages" replace />} />
        <Route path="services" element={<Navigate to="/how-it-works" replace />} />
        <Route path="zpilot-cloud" element={<Navigate to="/how-it-works" replace />} />
        <Route path="zpilot-cloud/onboarding" element={<Navigate to="/pilot" replace />} />
        <Route path="zpilot-cloud/appsec-governance" element={<Navigate to="/solutions/assure-applications" replace />} />
        <Route path="platform" element={<Navigate to="/how-it-works" replace />} />
        <Route path="platform/*" element={<Navigate to="/how-it-works" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
