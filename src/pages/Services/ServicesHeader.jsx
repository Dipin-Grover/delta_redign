import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function ServicesHeader() {
  const { isDark } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-4xl text-center"
    >
      {/* Badge */}
      {/* <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
        style={{
          background: isDark ? "rgba(37,99,235,0.12)" : "#dbeafe",
          border: isDark ? "1px solid rgba(37,99,235,0.25)" : "1px solid #bfdbfe",
          color: isDark ? "#93c5fd" : "#1d4ed8",
        }}
      >
        <Sparkles size={15} />
        Premium Digital Solutions
        <ArrowUpRight size={14} style={{ opacity: 0.6 }} />
      </motion.div> */}

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mt-7 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[3.75rem]"
        style={{ color: isDark ? "#ffffff" : "#0f172a" }}
      >
        Building Digital Products
        <span className="mt-1 block bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 bg-clip-text text-transparent leading-tight">
          That Grow Businesses
        </span>
      </motion.h2>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="mx-auto mt-7 max-w-2xl text-lg leading-8"
        style={{ color: isDark ? "#94a3b8" : "#475569" }}
      >
        From AI-powered automation to enterprise software, we design,
        develop, and scale digital solutions that help ambitious businesses
        innovate faster and deliver exceptional customer experiences.
      </motion.p>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="mt-12 flex flex-wrap items-center justify-center gap-10"
      >
        {[
          { value: "200+", label: "Projects Delivered" },
          { value: "50+", label: "Expert Engineers" },
          { value: "98%", label: "Client Satisfaction" },
          { value: "9", label: "Service Areas" },
        ].map((stat, i) => (
          <div key={stat.label} className="text-center">
            <div
              className="text-2xl font-bold tracking-tight"
              style={{ color: isDark ? "#ffffff" : "#0f172a" }}
            >
              {stat.value}
            </div>
            <div
              className="mt-0.5 text-sm"
              style={{ color: isDark ? "#64748b" : "#6b7280" }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}