import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackToTopButton from "../components/BackToTopButton";
import ScrollProgressBar from "../components/ScrollProgressBar";
import LeadModal from "../components/LeadModal";
import { LeadModalProvider } from "../context/LeadModalContext";

export default function MainLayout() {
  const location = useLocation();

  return (
    <LeadModalProvider>
      <div className="relative flex min-h-screen flex-col bg-brand-background text-brand-text">
        <ScrollProgressBar />
        <Navbar />
        <main key={location.pathname} className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <BackToTopButton />
        <LeadModal />
      </div>
    </LeadModalProvider>
  );
}
