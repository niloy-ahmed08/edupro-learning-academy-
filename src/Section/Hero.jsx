import React from 'react'


import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiPlay,
  FiBookOpen,
  FiUsers,
  FiAward,
} from "react-icons/fi";

const Hero = () => {
  return (
    <>
       <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#071426] px-5 pt-32 pb-20 text-white lg:px-10"
    >
      {/* Background Decoration */}
      <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-orange-500/10 blur-[120px]" />
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm text-orange-400">
            <span className="h-2 w-2 rounded-full bg-orange-500" />
            Trusted Learning Academy
          </div>

          {/* Heading */}
          <h1 className="max-w-2xl text-4xl leading-tight font-extrabold md:text-6xl lg:text-7xl">
            আপনার Success Journey
            <span className="block text-orange-500">
              শুরু হোক আজ থেকেই!
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
            Experienced Teachers, Smart Learning System এবং Personal
            Guidance-এর মাধ্যমে গড়ে তুলুন আপনার Bright Future.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#courses"
              className="flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 font-bold text-white transition hover:bg-orange-600"
            >
              Explore Courses
              <FiArrowRight />
            </a>

            <a
              href="#admission"
              className="flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-orange-500 hover:text-orange-400"
            >
              <FiPlay />
              ভর্তি হতে চাই
            </a>
          </div>

          {/* Statistics */}
          <div className="mt-14 grid grid-cols-3 gap-5 border-t border-white/10 pt-8">
            <div>
              <div className="flex items-center gap-2 text-orange-400">
                <FiUsers />
                <h3 className="text-2xl font-bold">500+</h3>
              </div>
              <p className="mt-2 text-xs text-gray-400 md:text-sm">
                Happy Students
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-orange-400">
                <FiAward />
                <h3 className="text-2xl font-bold">95%</h3>
              </div>
              <p className="mt-2 text-xs text-gray-400 md:text-sm">
                Success Rate
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-orange-400">
                <FiBookOpen />
                <h3 className="text-2xl font-bold">20+</h3>
              </div>
              <p className="mt-2 text-xs text-gray-400 md:text-sm">
                Expert Teachers
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative mx-auto w-full max-w-lg"
        >
          {/* Main Image */}
          <div className="relative overflow-hidden rounded-[35px] border border-white/10 bg-white/5 p-3 shadow-2xl shadow-orange-500/10">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900"
              alt="Students celebrating academic success"
              className="h-[420px] w-full rounded-[28px] object-cover"
            />

            <div className="absolute inset-3 rounded-[28px] bg-gradient-to-t from-[#071426]/70 via-transparent to-transparent" />
          </div>

          {/* Floating Card 1 */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -left-8 top-16 rounded-2xl border border-white/10 bg-[#12243a] p-4 shadow-xl"
          >
            <p className="text-xs text-gray-400">Learning Progress</p>
            <h3 className="mt-1 text-2xl font-bold text-white">98.5%</h3>
            <p className="mt-1 text-xs text-green-400">
              Excellent Performance
            </p>
          </motion.div>

          {/* Floating Card 2 */}
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
            className="absolute -right-5 bottom-16 rounded-2xl border border-white/10 bg-[#12243a] p-4 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/20 text-orange-400">
                <FiAward size={23} />
              </div>
              <div>
                <h3 className="font-bold text-white">Top Results</h3>
                <p className="text-xs text-gray-400">Student Achievement</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section> 
    </>
  )
}

export default Hero
