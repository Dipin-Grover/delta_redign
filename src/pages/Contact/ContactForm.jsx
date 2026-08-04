import { motion } from "framer-motion";
import { SendHorizontal } from "lucide-react";
import { services } from "./contactData";

export default function ContactForm() {
  return (
    <motion.form
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-slate-200
        bg-white/80
        p-8
        shadow-[0_25px_80px_rgba(15,23,42,.08)]
        backdrop-blur-xl
      "
    >
      {/* Background Glow */}
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative">
        <span className="text-sm font-semibold uppercase tracking-wider text-cyan-600">
          Get In Touch
        </span>

        <h3 className="mt-3 text-3xl font-bold text-slate-900">
          Tell us about your project
        </h3>

        <p className="mt-3 text-slate-500">
          Fill in the details below and our team will contact you shortly.
        </p>

        {/* Inputs */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <input
            type="text"
            placeholder="Full Name"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 outline-none transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 outline-none transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 outline-none transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
          />

          <select
            className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 outline-none transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
          >
            <option>Select Service</option>

            {services.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
        </div>

        {/* Message */}
        <textarea
          rows={4}
          placeholder="Tell us about your project..."
          className="mt-5 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition-all duration-300 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
        />

        {/* Footer */}
        <div className="mt-8 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-500">
            We typically respond within 24 hours.
          </p>

          <motion.button
            whileHover={{
              scale: 1.04,
              y: -2,
            }}
            whileTap={{
              scale: 0.96,
            }}
            className="
              group
              inline-flex
              items-center
              gap-3
              rounded-full
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              px-7
              py-3.5
              font-semibold
              text-white
              shadow-lg
              transition-all
              duration-300
              hover:shadow-cyan-500/30
            "
          >
            Send Message

            <SendHorizontal
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </motion.button>
        </div>
      </div>
    </motion.form>
  );
}