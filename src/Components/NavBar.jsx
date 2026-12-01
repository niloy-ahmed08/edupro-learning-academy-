
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiBookOpen,
  FiArrowUpRight,
} from "react-icons/fi";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Courses", href: "#courses" },
  { name: "Teachers", href: "#teachers" },
  { name: "Results", href: "#results" },
  { name: "Contact", href: "#contact" },
];

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#071426]/90 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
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
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 transition hover:text-orange-400"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Admission Button */}
        <a
          href="#admission"
          className="hidden items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/20 lg:flex"
        >
          Admission Now
          <FiArrowUpRight size={18} />
        </a>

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
        <div className="border-t border-white/10 bg-[#071426] px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-gray-300 hover:text-orange-400"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#admission"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-3 font-bold text-white"
            >
              Admission Now <FiArrowUpRight />
            </a>
          </div>
        </div>
      )}
    </motion.header>
  );
};

export default NavBar;

