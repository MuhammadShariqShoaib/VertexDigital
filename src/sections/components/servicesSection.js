"use client";

import { motion } from "framer-motion";

// Example services array (replace with your actual icons & text)
const services = [
  {
    title: "Web Development",
    description: "Modern, scalable, and lightning-fast websites built with cutting-edge technology.",
    icon: require("lucide-react").Code,
  },
  {
    title: "Mobile Apps",
    description: "Seamless iOS & Android apps designed for performance and user experience.",
    icon: require("lucide-react").Smartphone,
  },
  {
    title: "UI/UX Design",
    description: "Crafting intuitive, elegant, and visually stunning user interfaces.",
    icon: require("lucide-react").Palette,
  },
  {
    title: "Cloud Solutions",
    description: "Reliable and secure cloud infrastructure to scale your business globally.",
    icon: require("lucide-react").Cloud,
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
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
              Services
            </motion.span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto"
          >
            Comprehensive digital solutions tailored to your business needs
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.03,
                transition: { type: "spring", stiffness: 200, damping: 12 },
              }}
              className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 text-center hover:border-indigo-500/50 transition-all cursor-pointer group"
            >
              <service.icon
                className="mx-auto mb-4 text-indigo-400 group-hover:text-purple-400 transition-colors duration-300"
                size={40}
              />
              <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm sm:text-base">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
