
import { useState } from "react";
import { motion } from "framer-motion";

import {
  FiMenu,
  FiX,
  FiBookOpen,
  FiArrowUpRight,
} from "react-icons/fi";

import { NavLink } from "react-router";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Courses", to: "/course" },
  { name: "Teachers", to: "/teachers" },
  { name: "Results", to: "/results" },
  { name: "Contact", to: "/contact" },
];

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navStyle = ({ isActive }) =>
    `text-sm font-medium transition duration-300 ${
      isActive
        ? "text-orange-500"
        : "text-gray-300 hover:text-orange-400"
    }`;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#071426]/90 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white">
            <FiBookOpen size={23} />
          </div>

          <div>
            <h2 className="text-xl font-extrabold tracking-wide text-white">
              EDU<span className="text-orange-500">PRO</span>
            </h2>

            <p className="text-[10px] tracking-[2px] text-gray-400">
              LEARNING ACADEMY
            </p>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              className={navStyle}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Admission Button */}
        <NavLink
          to="/admission"
          className="hidden items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/20 lg:flex"
        >
          Admission Now
          <FiArrowUpRight size={18} />
        </NavLink>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX size={27} /> : <FiMenu size={27} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="border-t border-white/10 bg-[#071426] px-5 py-5 lg:hidden"
        >
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={navStyle}
              >
                {link.name}
              </NavLink>
            ))}

            <NavLink
              to="/admission"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-3 font-bold text-white"
            >
              Admission Now
              <FiArrowUpRight />
            </NavLink>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default NavBar;
