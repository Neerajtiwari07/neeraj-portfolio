import React from "react";
import { motion } from "framer-motion";

function Experience() {
  return (
    <div className="p-10">
      <h2 className="text-4xl font-bold mb-6 text-center bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
        Experience
      </h2>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-black/40 p-6 rounded-xl shadow-lg"
      >
        <h3 className="text-xl font-semibold text-indigo-400">
          Python Intern – Shri Balaji Infotech
        </h3>
        <p className="mt-2 text-gray-300">Aug 2024 – Sept 2024</p>
        <ul className="list-disc list-inside mt-4 space-y-2 text-gray-200">
          <li>Completed 60 hours of industrial training</li>
          <li>Built 'Sky Track' using Python & Django</li>
          <li>Hands-on backend development experience</li>
        </ul>
      </motion.div>
    </div>
  );
}

export default Experience;
