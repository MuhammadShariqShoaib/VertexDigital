import { motion } from "framer-motion";
import { Briefcase, Users, Calendar } from "lucide-react";
import {Link} from "react-scroll"

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            {/* Animated Heading */}
            <motion.h2
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight"
            >
              About{" "}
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
                Vertex
              </motion.span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-gray-300 text-base sm:text-lg md:text-xl mb-4"
            >
              Vertex Technology is a creative software house specializing in
              web, mobile, and digital product development. We help businesses
              grow with scalable technology solutions and beautiful design.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-400 text-sm sm:text-base md:text-lg mb-8"
            >
              Our team of expert developers, designers, and strategists work
              together to deliver innovative solutions that drive real business
              results. From concept to deployment, we're with you every step of
              the way.
            </motion.p>

            {/* Get a Quote Button */}
<Link
  to="contact"
  smooth={true}
  duration={600}
  offset={-64} // adjust if you have a fixed navbar
>
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.3 }}
    className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-indigo-500/50 transition-all text-sm sm:text-base md:text-lg"
  >
    Get a Quote
  </motion.button>
</Link>

          </motion.div>

          {/* Right Stats Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4 sm:gap-6"
          >
            {[
              { icon: Briefcase, value: "50+", label: "Projects" },
              { icon: Users, value: "10+", label: "Clients" },
              // { icon: Calendar, value: "2+", label: "Years" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 sm:p-6 text-center"
              >
                <stat.icon className="mx-auto mb-3 sm:mb-4 text-indigo-400" size={28} />
                <div className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-xs sm:text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
