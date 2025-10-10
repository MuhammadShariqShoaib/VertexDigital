"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { Link } from "react-scroll";
import { ArrowRight } from "lucide-react";
import "../shared/styles/hero.css";

export default function HeroSection() {
  // Pre-generate floating dots once for consistent rendering
  const floatingDots = useMemo(() => (
    [...Array(50)].map(() => ({
      size: Math.random() * 3 + 1,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: Math.random() * 3 + 2,
    }))
  ), []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 animate-gradient" />

      {/* Floating particles */}
      <div className="absolute inset-0">
        {floatingDots.map((dot, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              width: dot.size,
              height: dot.size,
              left: dot.left,
              top: dot.top,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: dot.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Hero content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(168,85,247,0.3)]">
            Vertex Technology
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-6 md:mb-8"
        >
          Empowering Digital Innovation
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-lg text-gray-400 mb-8 md:mb-12 max-w-2xl mx-auto"
        >
          We build cutting-edge software solutions that transform businesses
          and create exceptional digital experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link
            to="portfolio"
            smooth={true}
            duration={500}
            offset={-64}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold transition-all cursor-pointer group hover:scale-105 hover:shadow-[0_0_20px_rgba(129,140,248,0.5)]"
          >
            Explore Our Work
            <ArrowRight
              className="group-hover:translate-x-1 transition-transform"
              size={20}
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
