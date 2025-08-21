import React from "react";
import { motion } from "framer-motion";

const projects = [
  { title: "Portfolio Website", desc: "React + Tailwind animated portfolio", link: "#" },
  { title: "Sky Track", desc: "Python Django Backend Project", link: "#" },
  { title: "Full-Stack CRUD", desc: "Spring Boot + React REST APIs", link: "#" },
];

function Projects() {
  return (
    <div className="p-10">
      <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
        Projects
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-black/40 rounded-xl p-6 shadow-lg hover:shadow-xl hover:scale-105 transition"
          >
            <h3 className="text-xl font-semibold text-pink-400">{p.title}</h3>
            <p className="mt-3 text-gray-200">{p.desc}</p>
            <a href={p.link} className="mt-3 block text-blue-400 hover:text-blue-300">
              🔗 View Project
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
