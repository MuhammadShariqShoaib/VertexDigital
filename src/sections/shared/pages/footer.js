import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="border-t border-white/10 py-8 px-4 text-center text-gray-400 bg-[#0f172a]"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© 2025 Vertex Technology. All Rights Reserved.</p>

        <div className="flex justify-center space-x-6">
          {/* <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-400 transition-colors"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-400 transition-colors"
          >
            <Linkedin size={20} />
          </a> */}
          {/* <a
            href="https://www.instagram.com/buildwithus.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-400 transition-colors"
          > */}
            {/* <Twitter size={20} /> */}
          {/* </a> */}
        </div>
      </div>
    </motion.footer>
  );
}
