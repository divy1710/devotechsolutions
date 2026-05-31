import { AnimatePresence } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackToTopButton from "../components/BackToTopButton";
import PageTransition from "../components/PageTransition";
import ScrollProgressBar from "../components/ScrollProgressBar";
import LeadModal from "../components/LeadModal";
import { LeadModalProvider } from "../context/LeadModalContext";

export default function MainLayout() {
  const location = useLocation();

  return (
    <LeadModalProvider>
      <div className="relative min-h-screen overflow-hidden bg-brand-background text-brand-text">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-hero-radial" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-fade bg-[length:40px_40px] opacity-[0.05]" />
        <ScrollProgressBar />
        <Navbar />
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <main>
              <Outlet />
            </main>
          </PageTransition>
        </AnimatePresence>
        <Footer />
        <BackToTopButton />
        <LeadModal />
      </div>
    </LeadModalProvider>
  );
}
