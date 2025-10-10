"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Example data (replace with your real portfolio projects)
const portfolio = [
 {
    title: "AutoModel Insight",
    description:
      "AI-powered car identification system that detects make, model, and variant from images. Features a 3D visualization of the detected car and uses deep learning to identify scratches and dents — available on web and mobile.",
    image:
      "https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    title: "DressCode Detection (Real-Time)",
    description:
      "An AI-based real-time dress code monitoring system using computer vision to detect compliance via live camera feeds. Instantly identifies violations and sends alerts to administrators.",
    image:
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    title: "QuickDispatch",
    description:
      "End-to-end dispatch app: load assignments, route optimization, driver app, and live tracking.",
    image:
      "https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    title: "Pinion Partners",
    description:
      "Global press-release and multimedia distribution — combining paid + earned media to deliver measurable results. Trusted by PR, investor relations, public policy, and marketing professionals for secure, precise outreach and reliable reach.",
    image:
      "https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    title: "Blockchain Document Verification System",
    description:
      "Immutable verification of documents using blockchain — issue, sign, timestamp, and verify credentials with auditable proofs.",
    image:
      "https://images.pexels.com/photos/5775850/pexels-photo-5775850.jpeg?auto=compress&cs=tinysrgb&w=600",
  },

  
];


export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight"
          >
            Our{" "}
            <motion.span
              className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent inline-block"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Portfolio
            </motion.span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto"
          >
            Showcasing our best work and successful projects
          </motion.p>
        </motion.div>

        {/* Slider */}
        <div
          className="flex overflow-x-auto snap-x snap-mandatory gap-6 sm:gap-8 px-1 scrollbar-hide"
          style={{
            scrollBehavior: "smooth",
          }}
        >
          {portfolio.map((project, index) => (
            <motion.div
              key={index}
              className="snap-center flex-shrink-0 w-[90%] sm:w-[48%] lg:w-[30%] group cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="relative overflow-hidden rounded-2xl mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 sm:h-64 lg:h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <span className="text-white font-semibold flex items-center gap-2 text-sm sm:text-base">
                    View Details <ArrowRight size={16} />
                  </span>
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2 group-hover:text-indigo-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm sm:text-base">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
