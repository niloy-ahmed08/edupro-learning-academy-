import React from 'react'

import {
  FiBookOpen,
  FiMapPin,
  FiPhone,
  FiMail,
  FiArrowUpRight,
  FiFacebook,
  FiInstagram,
  FiYoutube,
  FiTwitter,
} from "react-icons/fi";
import { NavLink } from 'react-router';


const navLinks = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Courses", to: "/course" },
  { name: "Teachers", to: "/teachers" },
  { name: "Results", to: "/results" },
  { name: "Contact", to: "/contact" },
];

const Footer = () => {



  return (
    <>
     <footer
      id="contact"
      className="border-t border-white/10 bg-[#050f1d] px-5 pt-20 text-white lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Main Footer */}
        <div className="grid gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500">
                <FiBookOpen size={25} />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold">
                  EDU<span className="text-orange-500">PRO</span>
                </h2>
                <p className="text-[10px] tracking-[2px] text-gray-400">
                  LEARNING ACADEMY
                </p>
              </div>
            </a>

            <p className="mt-6 max-w-xs text-sm leading-8 text-gray-400">
              সঠিক Education এবং Smart Learning-এর মাধ্যমে
              শিক্ষার্থীদের Bright Future গড়ে তোলাই আমাদের লক্ষ্য।
              Learn Today, Lead Tomorrow.
            </p>

            {/* Social Icons */}
            <div className="mt-7 flex gap-3">
              {[
                { icon: <FiFacebook />, link: "#" },
                { icon: <FiInstagram />, link: "#" },
                { icon: <FiYoutube />, link: "#" },
                { icon: <FiTwitter />, link: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  aria-label={`Social media ${index + 1}`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition hover:border-orange-500 hover:bg-orange-500 hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-7 text-lg font-bold">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              {navLinks.map((link) => (
                <NavLink
              key={link.name}
              to={link.to}
              className="space-y-4 text-sm block text-gray-400"
              // className={navStyle}
            >
              {link.name}
            </NavLink>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="mb-7 text-lg font-bold">
              Popular Courses
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              {[
                "SSC Academic Program",
                "HSC Academic Program",
                "University Admission",
                "English Foundation",
                "ICT & Computer",
                "Special Academic Care",
              ].map((course) => (
                <li key={course}>
                  <a
                    href="#courses"
                    className="transition hover:pl-2 hover:text-orange-400"
                  >
                    {course}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-lg font-bold">
              Get In Touch
            </h3>

            <div className="space-y-6 text-sm text-gray-400">

              <div className="flex items-start gap-3">
                <FiMapPin className="mt-1 shrink-0 text-xl text-orange-500" />
                <p>
                  Your Coaching Center Address,
                  <br />
                  Dhaka, Bangladesh
                </p>
              </div>

              <div className="flex items-center gap-3">
                <FiPhone className="shrink-0 text-lg text-orange-500" />
                <a href="tel:+8801XXXXXXXXX">
                  +880 1XXXXXXXXX
                </a>
              </div>

              <div className="flex items-center gap-3">
                <FiMail className="shrink-0 text-lg text-orange-500" />
                <a href="mailto:info@edupro.com">
                  info@edupro.com
                </a>
              </div>

            </div>

            <a
              href="#admission"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-orange-500 px-6 py-3 text-sm font-bold transition hover:bg-orange-600"
            >
              Apply For Admission
              <FiArrowUpRight />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-center sm:flex-row">

          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} EDUPRO Learning Academy.
            All Rights Reserved.
          </p>

          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#privacy" className="transition hover:text-orange-400">
              Privacy Policy
            </a>

            <a href="#terms" className="transition hover:text-orange-400">
              Terms & Conditions
            </a>
          </div>

          <a
            href="#home"
            className="flex items-center gap-2 text-xs text-orange-400 transition hover:text-orange-300"
          >
            Back To Top
            <FiArrowUpRight />
          </a>
        </div>

      </div>
    </footer>
    </>
  )
}

export default Footer
