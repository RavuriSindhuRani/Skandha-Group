import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { fetchPublicSettings, trackActivityEvent } from './api/client';
import { AuthProvider, useAuth } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';

// Public Marketing Pages
import HomePage from './pages/HomePage';
import ProjectPage from './pages/ProjectPage';
import GalleryPage from './pages/GalleryPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BlogsPage from './pages/BlogsPage';
import BlogDetailPage from './pages/BlogDetailPage';
import CorridorPage from './pages/CorridorPage';

// Standalone Master Plan Plot Viewer (Lazy-loaded so vendor-three never loads on marketing pages)
const PlotViewerStandalone = lazy(() => import('./pages/PlotViewerStandalone'));

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
const AdminPlots = lazy(() => import('./pages/admin/AdminPlots'));
import AdminBookings from './pages/admin/AdminBookings';

// Protected Admin Route Guard
function ProtectedAdminRoute({ children }) {
  const { isAuthenticated, loading, sessionExpired } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-4 border-brand-orange border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    const redirectUrl = sessionExpired ? '/admin/login?reason=expired' : '/admin/login';
    return <Navigate to={redirectUrl} replace />;
  }

  return children;
}

// Public Marketing Website Wrapper (With Main Navbar and Footer)
function PublicLayout({ settings }) {
  const location = useLocation();

  // Scroll to top on page navigation and track visitor page view
  useEffect(() => {
    window.scrollTo(0, 0);
    trackActivityEvent('page_viewed', null, {
      page: location.pathname,
      title: document.title
    });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white relative selection:bg-orange-100 selection:text-orange-900">
      <ScrollProgress />
      <Navbar settings={settings} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/project" element={<ProjectPage />} />
          <Route path="/projects" element={<ProjectPage />} />
          <Route path="/brundavanam" element={<ProjectPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/blogs" element={<BlogsPage settings={settings} />} />
          <Route path="/blogs/sagar-highway-open-plots-growth" element={<Navigate to="/blogs/srisailam-highway-open-plots" replace />} />
          <Route path="/blogs/dtcp-approved-plots-telangana-guide" element={<Navigate to="/blogs/open-plots-in-kadthal" replace />} />
          <Route path="/blogs/skandha-group-brundavanam-real-estate-vision" element={<Navigate to="/blogs/open-plots-in-kadthal" replace />} />
          <Route path="/blogs/invest-telangana-global-summit-2026-wrap-up-9-7-lakh-crore" element={<Navigate to="/blogs/future-city-open-plots" replace />} />
          <Route path="/blogs/invest-telangana-global-summit-2026-day-1-bharat-future-city" element={<Navigate to="/blogs/open-plots-near-future-city" replace />} />
          <Route path="/blogs/telangana-rising-global-summit-2026-future-city" element={<Navigate to="/blogs/kadthal-open-plots-for-sale" replace />} />
          <Route path="/blogs/telangana-future-city-kadthal-impact" element={<Navigate to="/blogs/telangana-future-city-plots" replace />} />
          <Route path="/blogs/srisailam-highway-real-estate-investment" element={<Navigate to="/blogs/srisailam-highway-open-plots" replace />} />
          <Route path="/blogs/kadthal-residential-open-plots-guide" element={<Navigate to="/blogs/open-plots-in-kadthal" replace />} />
          {/* Consolidate programmatic doorway slugs into primary pillar landing pages */}
          <Route path="/blogs/open-plots-near-future-city" element={<Navigate to="/open-plots-near-future-city" replace />} />
          <Route path="/blogs/future-city-open-plots" element={<Navigate to="/open-plots-near-future-city" replace />} />
          <Route path="/blogs/bharat-future-city-open-plots" element={<Navigate to="/open-plots-near-future-city" replace />} />
          <Route path="/blogs/telangana-future-city-plots" element={<Navigate to="/open-plots-near-future-city" replace />} />
          <Route path="/blogs/future-city-hyderabad-plots" element={<Navigate to="/open-plots-near-future-city" replace />} />
          <Route path="/blogs/open-plots-in-kadthal" element={<Navigate to="/open-plots-in-kadthal" replace />} />
          <Route path="/blogs/open-plots-near-by-kadthal" element={<Navigate to="/open-plots-in-kadthal" replace />} />
          <Route path="/blogs/kadthal-open-plots-for-sale" element={<Navigate to="/open-plots-in-kadthal" replace />} />
          <Route path="/blogs/villa-plots-in-kadthal" element={<Navigate to="/open-plots-in-kadthal" replace />} />
          <Route path="/blogs/plots-near-maisigandi-temple-kadthal" element={<Navigate to="/open-plots-in-kadthal" replace />} />
          <Route path="/blogs/dtcp-approved-plots-in-kadthal" element={<Navigate to="/open-plots-in-kadthal" replace />} />
          <Route path="/blogs/plots-near-regional-ring-road-kadthal" element={<Navigate to="/plots-on-srisailam-highway" replace />} />
          <Route path="/blogs/:slug" element={<BlogDetailPage settings={settings} />} />
          <Route path="/blog" element={<Navigate to="/blogs" replace />} />

          {/* Location Corridor Landing Pages (Kadthal, Srisailam Highway, Sagar Highway) */}
          <Route path="/kadthal-plots" element={<CorridorPage slug="kadthal-plots" settings={settings} />} />
          <Route path="/kadthal-open-plots" element={<Navigate to="/kadthal-plots" replace />} />
          <Route path="/srisailam-highway-plots" element={<CorridorPage slug="srisailam-highway-plots" settings={settings} />} />
          <Route path="/srisailam-highway-ventures" element={<Navigate to="/srisailam-highway-plots" replace />} />
          <Route path="/sagar-highway-plots" element={<CorridorPage slug="sagar-highway-plots" settings={settings} />} />
          <Route path="/sagar-highway-projects" element={<Navigate to="/sagar-highway-plots" replace />} />
          {/* Dedicated SEO Landing Pages */}
          <Route path="/open-plots-in-kadthal" element={<CorridorPage slug="open-plots-in-kadthal" settings={settings} />} />
          <Route path="/open-plots-near-future-city" element={<CorridorPage slug="open-plots-near-future-city" settings={settings} />} />
          <Route path="/plots-on-srisailam-highway" element={<CorridorPage slug="plots-on-srisailam-highway" settings={settings} />} />
          <Route path="/dtcp-approved-plots-hyderabad" element={<CorridorPage slug="dtcp-approved-plots-hyderabad" settings={settings} />} />
          <Route path="/brundavanam-kadthal" element={<ProjectPage />} />
          <Route path="/about" element={<AboutPage settings={settings} />} />
          <Route path="/contact" element={<ContactPage settings={settings} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer settings={settings} />
      <BackToTop />
    </div>
  );
}

const DEFAULT_APP_SETTINGS = {
  companyName: 'Skandha Group',
  projectName: 'Kadthal Venture',
  projectLocation: 'Kadthal, Srisailam Highway, Hyderabad',
  officeAddress: '# 8-7-91/17/1, 4th Floor Bata Building, Beside Naveena Hospital, Main Road, Hastinapuram, Hyderabad, Telangana -500079',
  contactEmail: 'contact@skandhagroup.com',
  whatsappNumber: '919100031199',
  dtcpNumber: 'TLP NO. 87/2024/H',
  reraNumber: 'P02400009081',
  heroVideoUrl: '/assets/skanda-group.mp4',
  heroPosterUrl: '',
  brochurePdfUrl: '/assets/skandha_brochure.pdf',
  flyerPdfUrl: '/assets/skandha_flyer.pdf',
  socialLinks: {
    instagram: 'https://www.instagram.com/_skandhagroups_/',
    youtube: 'https://www.youtube.com/@SkandhaGroups-hyd',
    facebook: 'https://www.facebook.com/share/1FMmY12zRG/'
  },
  publicClaimsApproved: true,
  whatsappAvailable: true
};

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_APP_SETTINGS);

  useEffect(() => {
    fetchPublicSettings()
      .then(res => res.success && setSettings(res.settings))
      .catch(console.error);
  }, []);

  // Detect whether viewer is deployed at standalone subdomain e.g. plots.skandhagroup.com
  const isPlotsSubdomain = typeof window !== 'undefined' && (
    window.location.hostname.startsWith('plots.') ||
    window.location.search.includes('standalone=true')
  );

  return (
    <AuthProvider>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-50"><div className="w-8 h-8 border-4 border-brand-orange border-t-transparent rounded-full animate-spin" /></div>}>
        <Routes>
        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Portal */}
        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminLayout />
            </ProtectedAdminRoute>
          }
        >
          <Route index element={<Navigate to="/admin/plots" replace />} />
          <Route path="plots" element={<AdminPlots />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="*" element={<Navigate to="/admin/plots" replace />} />
        </Route>

        {/* Standalone Plot Viewer Route - NO Marketing Navbar, NO Hero, NO Footer */}
        <Route path="/plots" element={<PlotViewerStandalone settings={settings} />} />

        {/* If hosted on plots.skandhagroup.com subdomain, root '/' serves standalone viewer */}
        {isPlotsSubdomain ? (
          <Route path="/" element={<PlotViewerStandalone settings={settings} />} />
        ) : null}

        {/* Public Marketing Website */}
        <Route path="/*" element={<PublicLayout settings={settings} />} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}
