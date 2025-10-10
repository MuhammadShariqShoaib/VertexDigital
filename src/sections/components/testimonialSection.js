import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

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
          Hear from businesses who trusted us to bring their ideas to life
        </motion.p>

        {/* Review Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto mb-16 p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm"
        >
          <h3 className="text-xl font-semibold text-indigo-400 mb-4">
            Share Your Experience 💬
          </h3>
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full mb-3 px-4 py-2 rounded-lg bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <textarea
            placeholder="Your Feedback"
            value={form.feedback}
            onChange={(e) => setForm({ ...form, feedback: e.target.value })}
            rows="4"
            className="w-full mb-4 px-4 py-2 rounded-lg bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          ></textarea>
          <button
            type="submit"
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium hover:opacity-90 transition"
          >
            Submit Review
          </button>
        </motion.form>

        {/* Testimonials List */}
        <div className="grid md:grid-cols-3 gap-6">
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
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-300 mb-4 italic">“{t.feedback}”</p>
              <div>
                <div className="font-semibold text-indigo-400">{t.name}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
