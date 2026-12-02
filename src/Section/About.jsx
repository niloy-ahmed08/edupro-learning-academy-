import React from 'react'


import { motion } from "framer-motion";
import {
  FiCheckCircle,
  FiBookOpen,
  FiTarget,
  FiUsers,
  FiArrowUpRight,
} from "react-icons/fi";
import { NavLink } from 'react-router';

const features = [
  "Experienced & Expert Teachers",
  "Personalized Student Guidance",
  "Regular Exams & Progress Tracking",
  "Modern Smart Learning System",
];


const About = () => {
  return (
    <>
   <section
      
      className="relative overflow-hidden bg-[#0b1b30] px-5 py-24 text-white lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900"
              alt="Students learning together"
              className="h-[450px] w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          {/* Experience Card */}
          <div className="absolute -bottom-7 -right-3 rounded-2xl border border-white/10 bg-[#142943] p-6 shadow-xl sm:-right-7">
            <h3 className="text-4xl font-extrabold text-orange-500">
              10+
            </h3>
            <p className="mt-1 text-sm text-gray-300">
              Years of Excellence
            </p>
          </div>

          {/* Decoration */}
          <div className="absolute -left-5 -top-5 -z-0 h-24 w-24 rounded-full border-2 border-orange-500/30" />
        </motion.div>

        {/* Content Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-400">
            <FiBookOpen />
            About Our Academy
          </div>

          <h2 className="text-3xl leading-tight font-extrabold md:text-5xl">
            আমরা শুধু পড়াই না,
            <span className="block text-orange-500">
              Future তৈরি করি।
            </span>
          </h2>

          <p className="mt-6 leading-8 text-gray-400">
            EDUPRO Learning Academy-তে আমরা বিশ্বাস করি প্রতিটি
            শিক্ষার্থীর মধ্যে রয়েছে অসাধারণ সম্ভাবনা। আমাদের
            Experienced Teachers এবং Smart Learning System-এর
            মাধ্যমে শিক্ষার্থীদের Academic ও Personal Growth-এ
            সাহায্য করি।
          </p>

          {/* Features */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <FiCheckCircle
                  className="mt-1 shrink-0 text-orange-500"
                  size={20}
                />
                <p className="text-sm text-gray-300">{feature}</p>
              </div>
            ))}
          </div>

          {/* Bottom Info */}
          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <FiTarget className="mb-3 text-3xl text-orange-500" />
              <h3 className="font-bold">Our Mission</h3>
              <p className="mt-2 text-xs leading-6 text-gray-400">
                শিক্ষার্থীদের সঠিক Guideline দিয়ে এগিয়ে নেওয়া।
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <FiUsers className="mb-3 text-3xl text-orange-500" />
              <h3 className="font-bold">Our Vision</h3>
              <p className="mt-2 text-xs leading-6 text-gray-400">
                Quality Education সবার কাছে পৌঁছে দেওয়া।
              </p>
            </div>
          </div>

          <NavLink
            to={'/course'}
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 font-bold transition hover:bg-orange-600"
          >
            Explore Our Courses
            <FiArrowUpRight />
          </NavLink>
        </motion.div>
      </div>
    </section>
    </>
  )
}

export default About
