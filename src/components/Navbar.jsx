import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="backdrop-blur-md bg-black/40 shadow-lg p-4 flex justify-center gap-6 sticky top-0 z-50"
    >
      {["Home", "Projects", "Skills", "Experience", "Contact"].map((page) => (
        <NavLink
          key={page}
          to={page === "Home" ? "/" : `/${page.toLowerCase()}`}
          className="hover:text-pink-400 transition-colors font-semibold"
        >
          {page}
        </NavLink>
      ))}
    </motion.nav>
  );
}

export default Navbar;
