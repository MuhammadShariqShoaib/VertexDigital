"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const portfolio = [
  {
    title: "AutoModel Insight",
    description:
      "AutoModel Insight is an AI-powered web application built with the MERN stack and Flask, designed to identify the make, model, and variant of a car from an uploaded image. It uses a Convolutional Neural Network (CNN) trained on a custom dataset, achieving an impressive 92% accuracy in car recognition. The deep learning model was developed using TensorFlow and Keras and integrated with Flask for smooth API communication. The frontend is built with React.js, and MongoDB is used for secure and efficient data management. This project highlights strong expertise in computer vision, deep learning, and full-stack AI integration.",
    image: "/car.jpg",
    // link: "https://github.com/MuhammadShariqShoaib/autoModel.git",
  },
  {
    title: "DressCode Detection ",
    description:
      "Dress Code Inspector is a real-time dress code monitoring system designed for university campuses that uses the YOLO deep learning model with an impressive 93% accuracy to automatically detect and analyze students’ attire through live camera feeds. The system identifies students wearing improper dress and instantly links the violation to their LMS account or barcode ID, generating fines automatically. It features an admin dashboard for managing student records, reviewing stored violation images, and tracking fines efficiently. Built using Flask (Python), OpenCV, and SQL, the system integrates machine learning with institutional management to automate the manual dress code checking process, reduce human error, and promote a disciplined and professional academic environment.",
    image: "camera.jpg",
    // link: "https://github.com/SAMI731/Dress-Code",
  },
  {
    title: "Document Verification  ",
    description:
      "Blockchain Document Verification System is a secure web application designed to verify the authenticity of documents using blockchain technology. Each uploaded document is hashed and stored on the blockchain, ensuring immutability and transparency. When someone uploads a document for verification, the system compares its hash against the blockchain record to confirm whether it has been altered or tampered with. This project demonstrates expertise in decentralized systems, cryptographic validation, and secure data verification.",
    image: "doc.jpg",
    // link: "https://blockdoc.vercel.app",
  },


  {
    title: "QuickDispatch",
    description:
      "QuickDispatch is a real-time delivery and fleet management web application designed to help logistics companies efficiently manage drivers, orders, and delivery routes. It features live vehicle tracking using Google Maps API, automated route optimization, and delivery status updates for customers. The system allows admins to assign deliveries, monitor performance, and generate reports — all from an intuitive dashboard. Built with the MERN stack and JWT authentication, QuickDispatch provides a seamless, secure, and scalable solution for end-to-end dispatch operations.",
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

];

export default function PortfolioSection() {
  // Track which project is expanded
  const [expandedIndex, setExpandedIndex] = useState(null);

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
          style={{ scrollBehavior: "smooth" }}
        >
          {portfolio.map((project, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <motion.div
                key={index}
                className="snap-center flex-shrink-0 w-[90%] sm:w-[48%] lg:w-[30%]"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
              >
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-2xl mb-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-56 sm:h-64 lg:h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                      {/* <span className="text-white font-semibold flex items-center gap-2 text-sm sm:text-base">
                        View Details <ArrowRight size={16} />
                      </span> */}
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2 group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                </a>

                {/* Description with Read More */}
                <p
                  className={`text-gray-400 text-sm sm:text-base transition-all duration-300 ${isExpanded ? "" : "line-clamp-3"
                    }`}
                >
                  {project.description}
                </p>

                <button
                  onClick={() =>
                    setExpandedIndex(isExpanded ? null : index)
                  }
                  className="text-indigo-400 text-sm font-medium mt-2 hover:text-indigo-300 transition"
                >
                  {isExpanded ? "Read Less" : "Read More"}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}