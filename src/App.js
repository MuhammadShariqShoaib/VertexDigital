import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Link } from "react-scroll";
import {
  Code2,
  Smartphone,
  Palette,
  Video,
  ArrowRight,
  ChevronUp,
  Users,
  Briefcase,
  Calendar,
  Mail,
  Github,
  Linkedin,
  Instagram,
  Menu,
  X,
} from "lucide-react";

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const scrollRef = useRef(null);

  // Auto-center selected card on mobile
  useEffect(() => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const selectedCard = container.children[selectedIndex];
      if (selectedCard) {
        container.scrollTo({
          left:
            selectedCard.offsetLeft -
            container.offsetWidth / 2 +
            selectedCard.offsetWidth / 2,
          behavior: "smooth",
        });
      }
    }
  }, [selectedIndex]);

  const handleSelect = (index) => setSelectedIndex(index);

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

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "team", label: "Team" },
    { id: "contact", label: "Contact" },
  ];

  const services = [
    {
      icon: Code2,
      title: "Web Development",
      description:
        "Full-stack solutions with MERN & Next.js for scalable web applications",
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Cross-platform mobile applications built with Flutter",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Beautiful, intuitive interfaces that users love",
    },
    {
      icon: Video,
      title: "Video Editing",
      description: "Professional video production and post-production services",
    },
  ];

  const portfolio = [
    {
      title: "E-Commerce Platform",
      description: "Modern shopping experience with real-time inventory",
      image:
        "https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      title: "Healthcare App",
      description: "Patient management system with telemedicine features",
      image:
        "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      title: "Financial Dashboard",
      description: "Real-time analytics and reporting for fintech",
      image:
        "https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      title: "Social Media Platform",
      description: "Connect and engage with modern social features",
      image:
        "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      title: "Learning Management",
      description: "Interactive education platform with live classes",
      image:
        "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      title: "Real Estate Portal",
      description: "Property listings with virtual tours and AI matching",
      image:
        "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ];

  const team = [
    {
      name: "Muhammad Sami ",
      role: "CEO & Founder",
      image: "/sami.png",
    },
    {
      name: "Muhammad Adeel Sarwar",
      role: "Senior Developer",
      image: "/adeel.jpg",
    },
    {
      name: "Muhammad Shariq Shoaib",
      role: "Senior Developer",
      image: "shariq.jpeg",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-[#0f172a] text-white overflow-x-hidden">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 origin-left z-50"
        style={{ scaleX }}
      />

      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0f172a]/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"
            >
              Vertex
            </motion.div>

            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  to={link.id}
                  spy={true}
                  smooth={true}
                  duration={500}
                  offset={-64}
                  onSetActive={() => setActiveSection(link.id)}
                  className={`cursor-pointer transition-colors ${
                    activeSection === link.id
                      ? "text-indigo-400"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-[#0f172a] border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.id}
                  to={link.id}
                  spy={true}
                  smooth={true}
                  duration={500}
                  offset={-64}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-300 hover:text-indigo-400 cursor-pointer"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 animate-gradient" />
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white rounded-full"
              style={{
                width: Math.random() * 3 + 1,
                height: Math.random() * 3 + 1,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Vertex Technology
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-8"
          >
            Empowering Digital Innovation
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto"
          >
            We build cutting-edge software solutions that transform businesses
            and create exceptional digital experiences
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
              className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition-all cursor-pointer group"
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

      <section id="about" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                About{" "}
                <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                  Vertex
                </span>
              </h2>
              <p className="text-gray-300 text-lg mb-6">
                Vertex Technology is a creative software agency specializing in
                web, mobile, and digital product development. We help businesses
                grow with scalable technology solutions and beautiful design.
              </p>
              <p className="text-gray-400 mb-8">
                Our team of expert developers, designers, and strategists work
                together to deliver innovative solutions that drive real
                business results. From concept to deployment, we're with you
                every step of the way.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-6"
            >
              {[
                { icon: Briefcase, value: "150+", label: "Projects" },
                { icon: Users, value: "80+", label: "Clients" },
                { icon: Calendar, value: "5+", label: "Years" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center"
                >
                  <stat.icon
                    className="mx-auto mb-4 text-indigo-400"
                    size={32}
                  />
                  <div className="text-3xl font-bold mb-2 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="py-24 px-4 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our{" "}
              <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                Services
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to your business needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-indigo-500/50 transition-all cursor-pointer group"
              >
                <service.icon
                  className="mb-4 text-indigo-400 group-hover:text-purple-400 transition-colors"
                  size={40}
                />
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-400">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our{" "}
              <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                Portfolio
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Showcasing our best work and successful projects
            </p>
          </motion.div>

          {/* Slider */}
          <div
            className="flex overflow-x-auto snap-x snap-mandatory gap-8 px-1 scrollbar-hide"
            style={{
              scrollBehavior: "smooth",
            }}
          >
            {portfolio.map((project, index) => (
              <motion.div
                key={index}
                className="snap-center flex-shrink-0 w-[85%] md:w-[30%] group cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <span className="text-white font-semibold flex items-center gap-2">
                      View Details <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400">{project.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="team"
        className="py-24 px-4 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent"
      >
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Meet Our{" "}
              <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                Team
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Talented individuals dedicated to bringing your vision to life
            </p>
          </motion.div>

          {/* Slider */}
          <div
            ref={scrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-8 scrollbar-hide justify-start md:justify-center"
          >
            {team.map((member, index) => {
              const isSelected = index === selectedIndex;
              return (
                <motion.div
                  key={index}
                  layout
                  onClick={() => handleSelect(index)}
                  className={`snap-center flex-shrink-0 text-center cursor-pointer transition-all duration-500 
                ${isSelected ? "scale-110" : "scale-90 opacity-80"} 
                w-[85%] md:w-1/3`}
                >
                  <motion.div
                    layout
                    className={`relative mb-4 mx-auto w-48 h-48 rounded-full overflow-hidden border-4 
                    ${
                      isSelected ? "border-indigo-500" : "border-indigo-500/20"
                    } 
                    transition-all`}
                    whileHover={{ scale: 1.05 }}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </motion.div>

                </motion.div>
              );
            })}
          </div>

          {/* Selected Member Details */}
          <div className="mt-12 flex justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIndex}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl text-center px-4"
              >
                <h3 className="text-2xl font-bold mb-2">
                  {team[selectedIndex].name}
                </h3>
                <p className="text-indigo-400 mb-4">
                  {team[selectedIndex].role}
                </p>
                <p className="text-gray-300">
                  {team[selectedIndex].bio ||
                    "This team member is a key contributor to our success. Their expertise and passion drive our projects forward."}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get In{" "}
              <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                Touch
              </span>
            </h2>
            <p className="text-gray-400 text-lg">
              Ready to start your next project? Let's talk!
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8 mb-12"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Form submitted! (This is a demo)");
            }}
          >
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                placeholder="Your Name"
                className="bg-[#0f172a]/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                className="bg-[#0f172a]/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors"
                required
              />
            </div>
            <textarea
              placeholder="Your Message"
              rows={6}
              className="w-full bg-[#0f172a]/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors mb-6"
              required
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-indigo-500/50 transition-all flex items-center justify-center gap-2"
            >
              <Mail size={20} />
              Send Message
            </motion.button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-gray-400 mb-6">Follow us on social media</p>
            <div className="flex justify-center gap-6">
              {[
                { icon: Linkedin, href: "#" },
                { icon: Github, href: "#" },
                { icon: Instagram, href: "#" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/10 rounded-full p-3 hover:border-indigo-500/50 transition-all"
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 px-4 text-center text-gray-400">
        <p>© 2025 Vertex Technology. All Rights Reserved.</p>
      </footer>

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
