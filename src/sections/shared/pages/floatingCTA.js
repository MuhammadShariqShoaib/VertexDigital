"use client";
import { Link } from "react-scroll";
import { motion } from "framer-motion";

export default function FloatingCTA() {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 flex justify-between items-center md:hidden z-50 shadow-[0_-2px_15px_rgba(79,70,229,0.4)]"
    >
      <span className="text-sm font-medium">
        Let’s build something amazing 🚀
      </span>
      <Link
        to="contact"
        smooth={true}
        duration={500}
        offset={-64}
        className="bg-white text-indigo-600 px-4 py-2 rounded-full font-semibold text-sm hover:scale-105 transition-transform"
      >
        Get a Quote
      </Link>
    </motion.div>
  );
}
