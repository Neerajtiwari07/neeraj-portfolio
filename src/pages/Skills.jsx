import React from "react";
import { motion } from "framer-motion";

function Skills() {
  const skills = ["Python", "Java", "JavaScript", "React", "Spring Boot", "SQL"];
  return (
    <div className="p-10 text-center">
      <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
        Skills
      </h2>
      <div className="flex gap-4 flex-wrap justify-center">
        {skills.map((s, i) => (
          <motion.span
            key={i}
            whileHover={{ scale: 1.2 }}
            className="bg-gradient-to-r from-indigo-500 to-pink-500 px-6 py-2 rounded-full shadow-lg text-white font-semibold"
          >
            {s}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export default Skills;
