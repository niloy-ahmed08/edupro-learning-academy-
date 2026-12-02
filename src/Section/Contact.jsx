
import { motion } from "framer-motion";
import { FiMapPin, FiPhone, FiMail, FiSend } from "react-icons/fi";

const Contact = () => {
  return (
    <section className="min-h-screen bg-[#071426] px-5 pb-20 pt-32 text-white">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 font-semibold uppercase tracking-[3px] text-orange-500">
            Get In Touch
          </p>

          <h1 className="text-4xl font-extrabold md:text-5xl">
            Contact <span className="text-orange-500">Us</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Have questions about our courses? Contact us today.
            We are always ready to help you.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Contact Information */}
          <div className="space-y-6">

            {[
              {
                icon: FiMapPin,
                title: "Our Location",
                detail: "Dhaka, Bangladesh",
              },
              {
                icon: FiPhone,
                title: "Phone Number",
                detail: "+880 1XXXXXXXXX",
              },
              {
                icon: FiMail,
                title: "Email Address",
                detail: "info@edupro.com",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#10243B] p-6"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-2xl text-orange-500">
                  <item.icon />
                </div>

                <div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}

          </div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={(e) => {
              e.preventDefault();
              alert("Demo form submitted!");
            }}
            className="rounded-2xl border border-white/10 bg-[#10243B] p-7 md:p-9"
          >
            <h2 className="mb-7 text-2xl font-bold">
              Send Us a <span className="text-orange-500">Message</span>
            </h2>

            <div className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full rounded-xl border border-white/10 bg-[#071426] px-5 py-4 text-white outline-none transition focus:border-orange-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                required
                className="w-full rounded-xl border border-white/10 bg-[#071426] px-5 py-4 text-white outline-none transition focus:border-orange-500"
              />

              <input
                type="text"
                placeholder="Subject"
                required
                className="w-full rounded-xl border border-white/10 bg-[#071426] px-5 py-4 text-white outline-none transition focus:border-orange-500"
              />

              <textarea
                rows="5"
                placeholder="Write your message..."
                required
                className="w-full resize-none rounded-xl border border-white/10 bg-[#071426] px-5 py-4 text-white outline-none transition focus:border-orange-500"
              />

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-orange-500 px-6 py-4 font-bold text-white transition hover:bg-orange-600"
              >
                Send Message
                <FiSend />
              </button>

            </div>
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
