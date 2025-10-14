import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Instagram } from "lucide-react";
import toast from "react-hot-toast";

const fieldVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5 },
  }),
};

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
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
            Ready to start your next project? Let’s connect and make it happen.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = {
              name: e.target.name.value,
              email: e.target.email.value,
              message: e.target.message.value,
            };

            try {
              const response = await fetch(
                "http://localhost:5000/api/contact",
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(formData),
                }
              );

              const data = await response.json();

              if (response.ok) {
                toast.success("Message Sent Successfully")
                e.target.reset();
              } else {
                alert(`Error: ${data.error}`);
              }
            } catch (error) {
              toast.error("Something went wrong. Please try again.")
              console.error(error);
            }
          }}
          className="relative bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-lg hover:shadow-indigo-500/20 transition-all"
        >
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Name Field */}
            <motion.div
              custom={0}
              variants={fieldVariants}
              className="relative"
            >
              <input
                type="text"
                id="name"
                required
                placeholder=" "
                className="peer w-full bg-[#0f172a]/50 border border-white/10 rounded-lg px-4 pt-5 pb-2 focus:outline-none focus:border-indigo-500 transition-colors placeholder-transparent"
              />
              <label
                htmlFor="name"
                className="absolute left-4 top-2 text-gray-400 text-sm transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-2 peer-focus:text-sm peer-focus:text-indigo-400"
              >
                Your Name
              </label>
            </motion.div>

            {/* Email Field */}
            <motion.div
              custom={1}
              variants={fieldVariants}
              className="relative"
            >
              <input
                type="email"
                id="email"
                required
                placeholder=" "
                className="peer w-full bg-[#0f172a]/50 border border-white/10 rounded-lg px-4 pt-5 pb-2 focus:outline-none focus:border-indigo-500 transition-colors placeholder-transparent"
              />
              <label
                htmlFor="email"
                className="absolute left-4 top-2 text-gray-400 text-sm transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-2 peer-focus:text-sm peer-focus:text-indigo-400"
              >
                Your Email
              </label>
            </motion.div>
          </div>

          {/* Message Field */}
          <motion.div
            custom={2}
            variants={fieldVariants}
            className="relative mb-6"
          >
            <textarea
              id="message"
              rows={6}
              required
              placeholder=" "
              className="peer w-full bg-[#0f172a]/50 border border-white/10 rounded-lg px-4 pt-5 pb-2 focus:outline-none focus:border-indigo-500 transition-colors placeholder-transparent"
            ></textarea>
            <label
              htmlFor="message"
              className="absolute left-4 top-2 text-gray-400 text-sm transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-2 peer-focus:text-sm peer-focus:text-indigo-400"
            >
              Your Message
            </label>
          </motion.div>

          {/* Submit Button */}
          <motion.button
            custom={3}
            variants={fieldVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-indigo-500/40 transition-all flex items-center justify-center gap-2 text-white"
          >
            <Mail size={20} />
            Send Message
          </motion.button>
        </motion.form>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 mb-6">Follow us on social media</p>
          <div className="flex justify-center gap-6">
            {[
              // { icon: Linkedin, href: "#" },
              // { icon: Github, href: "#" },
              { icon: Instagram, href: "https://www.instagram.com/vertexdigitalpk?igsh=bGQ1YjBuOWdiY3F5&utm_source=qr" },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                whileHover={{ scale: 1.15, rotate: 5 }}
                className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/10 rounded-full p-3 hover:border-indigo-500/50 transition-all"
              >
                <social.icon size={24} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
