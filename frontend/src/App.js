import "@/App.css";
import "react-datepicker/dist/react-datepicker.css";
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { I18nProvider } from "@/context/I18nContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import CookieConsent from "@/components/CookieConsent";

import HomePage from "@/pages/HomePage";
import CarsPage from "@/pages/CarsPage";
import CarDetailPage from "@/pages/CarDetailPage";
import CompaniesPage from "@/pages/CompaniesPage";
import CompanyProfilePage from "@/pages/CompanyProfilePage";
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterPage";
import MyBookingsPage from "@/pages/MyBookingsPage";
import ProfilePage from "@/pages/ProfilePage";
import AboutPage from "@/pages/AboutPage";
import FAQPage from "@/pages/FAQPage";
import ContactPage from "@/pages/ContactPage";
import PricingPlansPage from "@/pages/PricingPlansPage";
import TermsPage from "@/pages/TermsPage";
import PrivacyPolicyPage from "@/pages/PrivacyPolicyPage";
import CookiePolicyPage from "@/pages/CookiePolicyPage";
import BookingPolicyPage from "@/pages/BookingPolicyPage";
import PartnerPolicyPage from "@/pages/PartnerPolicyPage";
import BlogPage from "@/pages/BlogPage";
import BlogDetailPage from "@/pages/BlogDetailPage";
import NotFoundPage from "@/pages/NotFoundPage";
import ResourcesPage from "@/pages/ResourcesPage";
import PromotePage from "@/pages/PromotePage";
import SitemapPage from "@/pages/SitemapPage";
import SupportPage from "@/pages/SupportPage";

import DashboardLayout from "@/pages/dashboard/DashboardLayout";
import DashboardOverview from "@/pages/dashboard/DashboardOverview";
import DashboardCars from "@/pages/dashboard/DashboardCars";
import DashboardBookings from "@/pages/dashboard/DashboardBookings";
import DashboardCompany from "@/pages/dashboard/DashboardCompany";
import DashboardWallet from "@/pages/dashboard/DashboardWallet";
import DashboardAnalytics from "@/pages/dashboard/DashboardAnalytics";
import DashboardOffers from "@/pages/dashboard/DashboardOffers";
import DashboardContract from "@/pages/dashboard/DashboardContract";
import DashboardHolidayPricing from "@/pages/dashboard/DashboardHolidayPricing";
import OfferPopup from "@/components/OfferPopup";

import AdminLayout from "@/pages/admin/AdminLayout";
import AdminOverview from "@/pages/admin/AdminOverview";
import AdminCompanies from "@/pages/admin/AdminCompanies";
import AdminUsers from "@/pages/admin/AdminUsers";
import DashboardMessages from "@/pages/admin/DashboardMessages";
import AdminPricingPlans from "@/pages/admin/AdminPricingPlans";
import AdminContracts from "@/pages/admin/AdminContracts";

function PublicLayout() {
  return (
    <>
      <Header />
      <main className="min-h-[60vh]"><Outlet /></main>
      <Footer />
    </>
  );
}

function ProtectedRoute({ role }) {
  const { user, loading } = useAuth();
  const loc = useLocation();
  if (loading || user === null) return <div className="min-h-[60vh] flex items-center justify-center text-zinc-500">Loading...</div>;
  if (!user) return <Navigate to="/login" state={{ from: loc.pathname }} replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return <Outlet />;
}

function App() {
  return (
    <div className="App">
      <I18nProvider>
        <AuthProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Toaster position="top-center" richColors />
            <OfferPopup />
            <Routes>
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/cars" element={<CarsPage />} />
                <Route path="/cars/:id" element={<CarDetailPage />} />
                <Route path="/companies" element={<CompaniesPage />} />
                <Route path="/companies/:id" element={<CompanyProfilePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/faq" element={<FAQPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/pricing-plans" element={<PricingPlansPage />} />
                <Route path="/terms-and-conditions" element={<TermsPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/cookie-policy" element={<CookiePolicyPage />} />
                <Route path="/booking-policy" element={<BookingPolicyPage />} />
                <Route path="/partner-policy" element={<PartnerPolicyPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/promote-your-company" element={<PromotePage />} />
                <Route path="/sitemap" element={<SitemapPage />} />
                <Route path="/support" element={<SupportPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/:slug" element={<BlogDetailPage />} />
                <Route path="*" element={<NotFoundPage />} />
                <Route element={<ProtectedRoute role="client" />}>
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/my-bookings" element={<MyBookingsPage />} />
                </Route>
              </Route>

              <Route element={<ProtectedRoute role="company" />}>
                <Route element={<DashboardLayout />}>
                  <Route path="/dashboard" element={<DashboardOverview />} />
                  <Route path="/dashboard/cars" element={<DashboardCars />} />
                  <Route path="/dashboard/bookings" element={<DashboardBookings />} />
                  <Route path="/dashboard/wallet" element={<DashboardWallet />} />
                  <Route path="/dashboard/analytics" element={<DashboardAnalytics />} />
                  <Route path="/dashboard/offers" element={<DashboardOffers />} />
                  <Route path="/dashboard/contract" element={<DashboardContract />} />
                  <Route path="/dashboard/holiday-pricing" element={<DashboardHolidayPricing />} />
                  <Route path="/dashboard/company" element={<DashboardCompany />} />
                </Route>
              </Route>

              <Route element={<ProtectedRoute role="admin" />}>
                <Route element={<AdminLayout />}>
                  <Route path="/admin" element={<AdminOverview />} />
                  <Route path="/admin/companies" element={<AdminCompanies />} />
                  <Route path="/admin/users" element={<AdminUsers />} />
                  <Route path="/admin/contact-messages" element={<DashboardMessages />} />
                  <Route path="/admin/pricing-plans" element={<AdminPricingPlans />} />
                  <Route path="/admin/contracts" element={<AdminContracts />} />
                </Route>
              </Route>
            </Routes>
          </BrowserRouter>
          <CookieConsent />
        </AuthProvider>
      </I18nProvider>
    </div>
  );
}

export default App;
