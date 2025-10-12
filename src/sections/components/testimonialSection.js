import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ayesha Khan",
    feedback:
      "Vertex Digital built our complete MERN stack eCommerce platform with a clean UI and fast performance. The entire development process was smooth and transparent.",
  },
  {
    name: "Omar Sheikh",
    feedback:
      "Their team transformed our business idea into a fully functional web app within weeks. The responsiveness and modern design are exactly what we envisioned.",
  },
];

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState([
    {
      name: "John Carter",
      feedback:
        "Vertex Technology transformed our vision into a world-class platform. Their dedication and creativity are unmatched!",
    },
    {
      name: "Sophia Ahmed",
      feedback:
        "Their team built our mobile app flawlessly. The UI/UX and performance exceeded expectations. Highly recommended!",
    },
    {
      name: "David Lee",
      feedback:
        "The professionalism, communication, and technical skills were excellent. Vertex is our go-to tech partner now.",
    },
  ]);

  const [form, setForm] = useState({ name: "", feedback: "" });

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("testimonials");
    if (stored) {
      setTestimonials(JSON.parse(stored));
    }
  }, []);

  // Save to localStorage whenever testimonials update
  useEffect(() => {
    localStorage.setItem("testimonials", JSON.stringify(testimonials));
  }, [testimonials]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.feedback.trim()) return;

    const newReview = { name: form.name.trim(), feedback: form.feedback.trim() };
    setTestimonials([newReview, ...testimonials]);
    setForm({ name: "", feedback: "" });
  };

  return (
    <section
      id="testimonials"
      className="py-24 px-4 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent"
    >
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          What Our{" "}
          <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Clients Say
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-400 text-lg max-w-2xl mx-auto mb-12"
        >
          Trusted by businesses for building modern MERN stack web applications
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/10 backdrop-blur-sm text-left"
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    size={18}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-300 mb-4 italic">“{t.feedback}”</p>
              <div className="font-semibold text-indigo-400">{t.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
