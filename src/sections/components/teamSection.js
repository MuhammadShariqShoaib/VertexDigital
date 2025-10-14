import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const team = [
  {
    name: "Muhammad Sami",
    role: "CEO & Founder",
    image: "/sami.png",
    // bio: "Sami crafts beautiful, intuitive designs loved by users.",
  },
  {
    name: "Muhammad Adeel Sarwar",
    role: "Senior Backend Engineer",
    image: "/adeel.jpg",
    bio: "Adeel architects efficient and scalable backend systems.",
  },
  {
    name: "Muhammad Shariq Shoaib",
    role: "Senior Full-Stack Developer",
    image: "shariq.jpeg",
    bio: "Shariq builds seamless interfaces and ensures great user experiences.",
  },
  {
    name: "Malik Anish",
    role: "Senior DevOps & Cloud Engineer",
    image: "Anish.jpg",
    bio: "Anish specializes in cloud infrastructure, CI/CD pipelines, and scalable DevOps solutions.",
  },
  {
    name: "Sardar Noor",
    role: "DevOps Engineer",
    image: "sardar.jpg",
    bio: "Ensures seamless integration, deployment, and scalability by bridging development and operations.",
  },
];

export default function TeamSection() {
  const scrollRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollLeft = container.scrollLeft;
    const containerWidth = container.offsetWidth;

    // Mobile only
    if (window.innerWidth < 768) {
      const newIndex = Math.round(scrollLeft / containerWidth);
      setSelectedIndex(newIndex % team.length);
    }
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container || window.innerWidth >= 768) return;

    const totalWidth = container.scrollWidth;
    const visibleWidth = container.offsetWidth;
    if (container.scrollLeft + visibleWidth >= totalWidth) {
      container.scrollLeft = 0;
    }
  }, [selectedIndex]);

  return (
    <section
      id="team"
      className="py-24 px-4 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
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

        {/* Mobile Slider */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex md:hidden overflow-x-auto snap-x snap-mandatory scrollbar-hide scroll-smooth"
        >
          {team.map((member, index) => (
            <div
              key={index}
              className="snap-center flex-shrink-0 w-full flex justify-center mb-6"
            >
              <div className="text-center px-4">
                <div className="relative mb-4 mx-auto w-36 h-36 rounded-full overflow-hidden border-4 border-indigo-500/40">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold">{member.name}</h3>
                <p className="text-indigo-400 text-sm">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Laptop / Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-5 gap-8 justify-items-center">
          {team.map((member, index) => (
            <div key={index} className="text-center">
              <div className="relative mb-4 mx-auto w-36 h-36 rounded-full overflow-hidden border-4 border-indigo-500/40">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg md:text-xl font-bold">{member.name}</h3>
              <p className="text-indigo-400 text-sm">{member.role}</p>
            </div>
          ))}
        </div>

        {/* Mobile Bio */}
        <div className="mt-8 flex justify-center md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="max-w-2xl text-center px-4"
            >
              <p className="text-gray-300">{team[selectedIndex].bio}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
