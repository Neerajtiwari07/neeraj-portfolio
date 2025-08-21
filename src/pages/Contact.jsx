import React from "react";
import { motion } from "framer-motion";

function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="p-10 text-center"
    >
      <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
        Contact
      </h2>
      <p>Email: <a href="mailto:neerajtiwari202082@gmail.com" className="text-pink-400">neerajtiwari202082@gmail.com</a></p>
      <p>Phone: <a href="tel:+917388033391" className="text-pink-400">+91 7388033391</a></p>
      <p>LinkedIn: <a href="#" className="text-blue-400">LinkedIn Profile</a></p>
      <p>GitHub: <a href="#" className="text-blue-400">GitHub Profile</a></p>
    </motion.div>
  );
}

export default Contact;
