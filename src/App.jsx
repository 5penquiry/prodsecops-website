import { Routes, Route, Navigate } from 'react-router-dom';

import Layout from './components/Layout';

import HomePage from './pages/HomePage';
import PilotPage from './pages/PilotPage';
import HowItWorksPage from './pages/HowItWorksPage';

import DesktopModelsPage from './pages/DesktopModelsPage';
import GovernedAdminPage from './pages/GovernedAdminPage';
import DeliveryTeamsPage from './pages/DeliveryTeamsPage';
import DpdpPage from './pages/DpdpPage';

import PackagesPage from './pages/PackagesPage';

import SolutionsPage, {
    SolutionDetailPage,
} from './pages/SolutionsPage';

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

                {/* Main website */}
                <Route index element={<HomePage />} />

                <Route
                    path="pilot"
                    element={<PilotPage />}
                />

                <Route
                    path="how-it-works"
                    element={<HowItWorksPage />}
                />

                {/* NativePilot services */}
                <Route
                    path="desktop-models"
                    element={<DesktopModelsPage />}
                />

                <Route
                    path="governed-administration"
                    element={<GovernedAdminPage />}
                />

                <Route
                    path="delivery-teams"
                    element={<DeliveryTeamsPage />}
                />

                <Route
                    path="dpdp-protection"
                    element={<DpdpPage />}
                />

                {/* Packages */}
                <Route
                    path="packages"
                    element={<PackagesPage />}
                />

                {/* Solutions */}
                <Route
                    path="solutions"
                    element={<SolutionsPage />}
                />

                <Route
                    path="solutions/:slug"
                    element={<SolutionDetailPage />}
                />

                {/* Assurance and contact */}
                <Route
                    path="assurance"
                    element={<AssurancePage />}
                />

                <Route
                    path="contact"
                    element={<ContactPage />}
                />

                {/* Legal and trust */}
                <Route
                    path="privacy"
                    element={<PrivacyPage />}
                />

                <Route
                    path="trust"
                    element={<TrustPage />}
                />

                <Route
                    path="terms"
                    element={<TermsPage />}
                />

                <Route
                    path="cookies"
                    element={<CookiesPage />}
                />

                {/* NativePilot convenience redirects */}
                <Route
                    path="dpdp"
                    element={
                        <Navigate to="/dpdp-protection" replace />
                    }
                />

                <Route
                    path="privacy-protection"
                    element={
                        <Navigate to="/dpdp-protection" replace />
                    }
                />

                <Route
                    path="pdi"
                    element={
                        <Navigate to="/desktop-models" replace />
                    }
                />

                <Route
                    path="models"
                    element={
                        <Navigate to="/desktop-models" replace />
                    }
                />

                <Route
                    path="approvals"
                    element={
                        <Navigate to="/governed-administration" replace />
                    }
                />

                {/* Pricing redirects */}
                <Route
                    path="pricing"
                    element={
                        <Navigate to="/packages" replace />
                    }
                />

                <Route
                    path="plans"
                    element={
                        <Navigate to="/packages" replace />
                    }
                />

                <Route
                    path="editions"
                    element={
                        <Navigate to="/packages" replace />
                    }
                />

                {/* Legacy zPilot Cloud redirects */}
                <Route
                    path="zpilot-cloud"
                    element={
                        <Navigate to="/how-it-works" replace />
                    }
                />

                <Route
                    path="zpilot-cloud/onboarding"
                    element={
                        <Navigate to="/pilot" replace />
                    }
                />

                <Route
                    path="zpilot-cloud/appsec-governance"
                    element={
                        <Navigate
                            to="/solutions/assure-applications"
                            replace
                        />
                    }
                />

                {/* Legacy services and platform redirects */}
                <Route
                    path="services"
                    element={
                        <Navigate to="/how-it-works" replace />
                    }
                />

                <Route
                    path="platform"
                    element={
                        <Navigate to="/how-it-works" replace />
                    }
                />

                <Route
                    path="platform/*"
                    element={
                        <Navigate to="/how-it-works" replace />
                    }
                />

                {/* Catch-all 404 */}
                <Route
                    path="*"
                    element={<NotFound />}
                />

            </Route>
        </Routes>
    );
}