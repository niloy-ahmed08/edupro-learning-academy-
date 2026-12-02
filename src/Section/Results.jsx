
import { motion } from "framer-motion";
import { FiAward, FiTrendingUp, FiUsers } from "react-icons/fi";

const results = [
  {
    name: "Rahim Ahmed",
    exam: "HSC Examination",
    grade: "GPA 5.00",
    year: "2025",
  },
  {
    name: "Nusrat Jahan",
    exam: "SSC Examination",
    grade: "GPA 5.00",
    year: "2025",
  },
  {
    name: "Sakib Hasan",
    exam: "HSC Examination",
    grade: "GPA 5.00",
    year: "2025",
  },
];

const Results = () => {
  return (
    <section className="min-h-screen bg-[#071426] px-5 pb-20 pt-32 text-white">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 font-semibold uppercase tracking-[3px] text-orange-500">
            Our Achievements
          </p>

          <h1 className="text-4xl font-extrabold md:text-5xl">
            Student <span className="text-orange-500">Results</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Celebrating our students' hard work, dedication, and outstanding
            academic achievements.
          </p>
        </motion.div>

        <div className="mb-14 grid gap-6 md:grid-cols-3">
          {[
            { icon: FiUsers, value: "500+", label: "Successful Students" },
            { icon: FiAward, value: "95%", label: "Success Rate" },
            { icon: FiTrendingUp, value: "200+", label: "Top Grades" },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="rounded-2xl border border-white/10 bg-[#10243B] p-8 text-center"
            >
              <item.icon className="mx-auto mb-4 text-4xl text-orange-500" />
              <h2 className="text-3xl font-extrabold">{item.value}</h2>
              <p className="mt-2 text-gray-400">{item.label}</p>
            </motion.div>
          ))}
        </div>

        <h2 className="mb-8 text-2xl font-bold">
          Our Top <span className="text-orange-500">Achievers</span>
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {results.map((student, index) => (
            <motion.div
              key={student.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="rounded-2xl border border-white/10 bg-[#10243B] p-7"
            >
              <FiAward className="mb-5 text-4xl text-orange-500" />

              <h3 className="text-xl font-bold">{student.name}</h3>

              <p className="mt-2 text-sm text-gray-400">{student.exam}</p>

              <div className="mt-5 flex items-center justify-between">
                <span className="font-bold text-orange-500">
                  {student.grade}
                </span>

                <span className="text-sm text-gray-400">
                  {student.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Results;
