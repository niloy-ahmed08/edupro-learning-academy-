
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBookOpen,
  FaGraduationCap,
  FaPaperPlane,
} from "react-icons/fa";

const Admission = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    className: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Admission Data:", formData);

    alert("Your admission application submitted successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      course: "",
      className: "",
    });
  };

  return (
    <section className="min-h-screen bg-slate-50 py-20 px-5">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-blue-600 font-semibold uppercase tracking-widest text-sm">
            Admission Open 2026
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mt-5 leading-tight">
            Start Your Journey
            <span className="text-blue-600"> With EduPro</span>
          </h1>

          <p className="text-slate-500 mt-6 leading-8">
            Take the first step toward your bright future.
            Join EduPro and learn from experienced teachers
            with a supportive learning environment.
          </p>

          <div className="mt-10 space-y-6">
            {[
              "Experienced and qualified teachers",
              "Modern learning environment",
              "Regular exams and progress tracking",
              "Personal guidance and support",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                  ✓
                </span>
                <p className="text-slate-700 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Admission Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white p-7 md:p-10 rounded-3xl shadow-xl border border-slate-100"
        >
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">
              Apply for Admission
            </h2>
            <p className="text-slate-500 mt-2">
              Fill out the form to get started.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Student Name */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Student Name
              </label>
              <div className="flex items-center border border-slate-200 rounded-xl px-4">
                <FaUser className="text-slate-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full p-4 outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Email Address
              </label>
              <div className="flex items-center border border-slate-200 rounded-xl px-4">
                <FaEnvelope className="text-slate-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full p-4 outline-none"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Phone Number
              </label>
              <div className="flex items-center border border-slate-200 rounded-xl px-4">
                <FaPhone className="text-slate-400" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="01XXXXXXXXX"
                  required
                  className="w-full p-4 outline-none"
                />
              </div>
            </div>

            {/* Class */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Select Class
              </label>
              <div className="flex items-center border border-slate-200 rounded-xl px-4">
                <FaGraduationCap className="text-slate-400" />
                <select
                  name="className"
                  value={formData.className}
                  onChange={handleChange}
                  required
                  className="w-full p-4 outline-none bg-transparent"
                >
                  <option value="">Choose your class</option>
                  <option value="Class 6">Class 6</option>
                  <option value="Class 7">Class 7</option>
                  <option value="Class 8">Class 8</option>
                  <option value="Class 9">Class 9</option>
                  <option value="Class 10">Class 10</option>
                  <option value="HSC">HSC</option>
                  <option value="Admission">Admission</option>
                </select>
              </div>
            </div>

            {/* Course */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Select Course
              </label>
              <div className="flex items-center border border-slate-200 rounded-xl px-4">
                <FaBookOpen className="text-slate-400" />
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                  className="w-full p-4 outline-none bg-transparent"
                >
                  <option value="">Choose a course</option>
                  <option value="Science">Science</option>
                  <option value="Commerce">Commerce</option>
                  <option value="Arts">Arts</option>
                  <option value="English">English</option>
                  <option value="ICT">ICT</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg shadow-blue-200"
            >
              Submit Application
              <FaPaperPlane />
            </button>

          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Admission;
