import React from "react";
import { motion } from "framer-motion";

function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="text-center p-10"
    >
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
        Neeraj Tiwari
      </h1>
      <p className="text-2xl mt-4 font-light">Aspiring Software Developer</p>
      <p className="mt-6 text-lg text-gray-200">
        BCA (Lucknow University) • Python Full Stack • Spring Boot • Data Science
      </p>
      <motion.a
        href="#"
        whileHover={{ scale: 1.1 }}
        className="mt-6 inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-semibold shadow-lg hover:shadow-pink-500/50"
      >
        Download Resume
      </motion.a>
    </motion.div>
  );
}

export default Home;
