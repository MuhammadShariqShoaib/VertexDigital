import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const team = [
  {
    name: "Muhammad Sami",
    role: "CEO & Founder",
    image: "/sami.png",
    bio: "Sami crafts beautiful, intuitive designs loved by users.",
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

    // Only for mobile
    if (window.innerWidth < 768) {
      const newIndex = Math.round(scrollLeft / containerWidth);
      setSelectedIndex(newIndex % team.length);
    }
  };

  // Mobile infinite scroll loop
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

        {/* Team Row / Mobile Slider */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto md:overflow-x-hidden snap-x snap-mandatory scrollbar-hide scroll-smooth md:justify-center md:gap-8"
        >
          {team.map((member, index) => (
            <div
              key={index}
              className="snap-center flex-shrink-0 w-full md:w-auto flex justify-center mb-6 md:mb-0"
            >
              <div className="text-center px-4">
                <div className="relative mb-4 mx-auto w-36 h-36 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-indigo-500/40">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg md:text-xl font-bold">{member.name}</h3>
                <p className="text-indigo-400 text-sm">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: Selected Member Bio */}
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
              <h3 className="text-2xl font-bold mb-2">
                {team[selectedIndex].name}
              </h3>
              <p className="text-indigo-400 mb-4">{team[selectedIndex].role}</p>
              <p className="text-gray-300">{team[selectedIndex].bio}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
