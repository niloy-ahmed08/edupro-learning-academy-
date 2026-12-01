import React from 'react'

import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiClock,
  FiBookOpen,
  FiUsers,
} from "react-icons/fi";

const courses = [
  {
    id: 1,
    title: "SSC Academic Program",
    category: "School Program",
    level: "Class 9-10",
    duration: "12 Months",
    students: "150+ Students",
    description: "SSC পরীক্ষার জন্য Complete Academic Preparation ও নিয়মিত পরীক্ষা।",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=700",
    color: "bg-blue-500/20 text-blue-400",
  },
  {
    id: 2,
    title: "HSC Academic Program",
    category: "College Program",
    level: "Class 11-12",
    duration: "18 Months",
    students: "200+ Students",
    description: "HSC বোর্ড পরীক্ষার জন্য Smart Learning এবং Subject-wise Guidance।",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=700",
    color: "bg-orange-500/20 text-orange-400",
  },
  {
    id: 3,
    title: "University Admission",
    category: "Admission Program",
    level: "Admission",
    duration: "6 Months",
    students: "100+ Students",
    description: "বিশ্ববিদ্যালয়ে ভর্তি পরীক্ষার জন্য Intensive Preparation Program।",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=700",
    color: "bg-purple-500/20 text-purple-400",
  },
  {
    id: 4,
    title: "English Foundation",
    category: "Language Program",
    level: "Beginner",
    duration: "4 Months",
    students: "80+ Students",
    description: "English Grammar, Speaking ও Communication Skills উন্নত করুন।",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700",
    color: "bg-green-500/20 text-green-400",
  },
  {
    id: 5,
    title: "ICT & Computer",
    category: "Skill Development",
    level: "Beginner",
    duration: "3 Months",
    students: "90+ Students",
    description: "ICT Fundamentals এবং প্রয়োজনীয় Computer Skills শিখুন।",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700",
    color: "bg-cyan-500/20 text-cyan-400",
  },
  {
    id: 6,
    title: "Academic Special Care",
    category: "Special Program",
    level: "All Levels",
    duration: "6 Months",
    students: "60+ Students",
    description: "দুর্বল শিক্ষার্থীদের জন্য Personal Guidance ও Extra Support।",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700",
    color: "bg-pink-500/20 text-pink-400",
  },
];
const Courses = () => {
  return (
    <>
       <section
      id="courses"
      className="bg-[#071426] px-5 py-24 text-white lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm text-orange-400">
            Our Courses
          </span>

          <h2 className="mt-7 text-3xl font-extrabold md:text-5xl">
            আমাদের জনপ্রিয়
            <span className="text-orange-500"> Courses</span>
          </h2>

          <p className="mt-5 leading-8 text-gray-400">
            আপনার Academic Goal অনুযায়ী বেছে নিন সঠিক Course।
            Learn Better, Grow Faster এবং Achieve Your Dreams.
          </p>
        </motion.div>

        {/* Course Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#10223a] transition hover:border-orange-500/40"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/80 to-transparent" />

                <span
                  className={`absolute left-5 top-5 rounded-full px-4 py-2 text-xs font-semibold ${course.color}`}
                >
                  {course.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-sm font-medium text-orange-400">
                  {course.level}
                </p>

                <h3 className="mt-3 text-xl font-bold transition group-hover:text-orange-400">
                  {course.title}
                </h3>

                <p className="mt-4 min-h-16 text-sm leading-7 text-gray-400">
                  {course.description}
                </p>

                {/* Details */}
                <div className="mt-6 flex flex-wrap gap-4 border-t border-white/10 pt-5 text-xs text-gray-400">
                  <span className="flex items-center gap-2">
                    <FiClock className="text-orange-400" />
                    {course.duration}
                  </span>

                  <span className="flex items-center gap-2">
                    <FiUsers className="text-orange-400" />
                    {course.students}
                  </span>
                </div>

                {/* Button */}
                <a
                  href="#admission"
                  className="mt-7 flex items-center justify-between rounded-xl border border-white/10 px-5 py-4 text-sm font-bold transition hover:border-orange-500 hover:bg-orange-500"
                >
                  Course Details
                  <FiArrowUpRight size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="mb-5 text-gray-400">
            নিজের জন্য সঠিক Course খুঁজে পাচ্ছেন না?
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-full bg-orange-500 px-8 py-4 font-bold transition hover:bg-orange-600"
          >
            Get Course Guidance
            <FiArrowUpRight />
          </a>
        </div>

      </div>
    </section>
    </>
  )
}

export default Courses
