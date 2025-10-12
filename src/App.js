import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ChevronUp,
} from "lucide-react";
import Navbar from "./sections/shared/pages/navbar";
import HeroSection from "./sections/components/heroSection";
import AboutSection from "./sections/components/aboutSection";
import ServicesSection from "./sections/components/servicesSection";
import PortfolioSection from "./sections/components/portfolioSection";
import TeamSection from "./sections/components/teamSection";
import ContactSection from "./sections/components/contactSection";
import Footer from "./sections/shared/pages/footer";
import TestimonialsSection from "./sections/components/testimonialSection";
import FloatingCTA from "./sections/shared/pages/floatingCTA";
import { Toaster } from "react-hot-toast";

function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-[#0f172a] text-white overflow-x-hidden cursor-default">

            <Toaster
        position="top-right"
        toastOptions={{
          success: {
            style: {
              background: "#1e293b",
              color: "#fff",
              border: "1px solid #22c55e",
            },
            iconTheme: {
              primary: "#22c55e",
              secondary: "#fff",
            },
          },
          error: {
            style: {
              background: "#1e293b",
              color: "#fff",
              border: "1px solid #ef4444",
            },
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fff",
            },
          },
        }}
      />
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 origin-left z-50"
        style={{ scaleX }}
      />

      <Navbar/>

      <HeroSection/>

      <AboutSection/>

      <ServicesSection/>

      <PortfolioSection/>

      <TeamSection/>

      {/* <TestimonialsSection/> */}

      <ContactSection/>

      <TestimonialsSection/>
      
      <FloatingCTA/>

      <Footer/>

      {showBackToTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-indigo-500 to-purple-500 p-4 rounded-full shadow-lg hover:shadow-indigo-500/50 transition-all z-40"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronUp size={24} />
        </motion.button>
      )}
    </div>
  );
}

export default App;
