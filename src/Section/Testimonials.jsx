
import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Rahim Ahmed",
    role: "HSC 2025 Student",
    image: "https://i.pravatar.cc/150?img=12",
    review:
      "EduPro Coaching helped me improve my academic performance. The teachers are very friendly and supportive.",
  },
  {
    name: "Nusrat Jahan",
    role: "Admission Student",
    image: "https://i.pravatar.cc/150?img=47",
    review:
      "The learning environment is excellent. Their teaching methods made difficult topics very easy to understand.",
  },
  {
    name: "Sakib Hasan",
    role: "SSC 2025 Student",
    image: "https://i.pravatar.cc/150?img=11",
    review:
      "I am really happy with my results. The teachers always motivate us to achieve our goals.",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-slate-50 py-24 px-5">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-blue-600 font-semibold tracking-widest uppercase text-sm">
            Student Reviews
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-4">
            What Our Students <span className="text-blue-600">Say</span>
          </h2>

          <p className="text-slate-500 mt-5 max-w-2xl mx-auto">
            Discover what our students say about their learning journey
            and experience with EduPro.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
            >
              <FaQuoteLeft className="text-4xl text-blue-100 mb-6" />

              <div className="flex gap-1 text-yellow-400 mb-5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} />
                ))}
              </div>

              <p className="text-slate-600 leading-7 mb-8">
                "{item.review}"
              </p>

              <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-slate-900">
                    {item.name}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;

