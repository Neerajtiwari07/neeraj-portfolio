import React from "react";
import { motion } from "framer-motion";

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="bg-black/40 text-center p-4 mt-10 backdrop-blur-md"
    >
      <p className="text-gray-300">
        © {new Date().getFullYear()} <span className="text-pink-400">Neeraj Tiwari</span> |
        Built with React + Tailwind + Framer Motion
      </p>
    </motion.footer>
  );
}

export default Footer;
