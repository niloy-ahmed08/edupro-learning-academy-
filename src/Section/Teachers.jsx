
import { motion } from "framer-motion";
import { FiAward, FiBookOpen, FiUsers } from "react-icons/fi";

const teachers = [
  {
    name: "John Smith",
    subject: "Mathematics",
    experience: "8+ Years Experience",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
  },
  {
    name: "Sarah Johnson",
    subject: "English",
    experience: "6+ Years Experience",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500",
  },
  {
    name: "David Wilson",
    subject: "Physics",
    experience: "10+ Years Experience",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
  },
];

const Teachers = () => {
  return (
    <section className="min-h-screen bg-[#071426] px-5 pb-20 pt-32 text-white">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 font-semibold uppercase tracking-[3px] text-orange-500">
            Meet Our Experts
          </p>

          <h1 className="text-4xl font-extrabold md:text-5xl">
            Our Professional <span className="text-orange-500">Teachers</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Learn from experienced educators who are dedicated to your
            academic success and personal growth.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {teachers.map((teacher, index) => (
            <motion.div
              key={teacher.name}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#10243B]"
            >
              <div className="h-72 overflow-hidden">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="h-full w-full object-cover transition duration-500 hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-bold">{teacher.name}</h2>

                <p className="mt-2 font-semibold text-orange-500">
                  {teacher.subject} Instructor
                </p>

                <p className="mt-4 flex items-center gap-2 text-sm text-gray-400">
                  <FiAward className="text-orange-500" />
                  {teacher.experience}
                </p>

                <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-sm text-gray-300">
                  <FiBookOpen className="text-orange-500" />
                  Professional Educator
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Teachers;
