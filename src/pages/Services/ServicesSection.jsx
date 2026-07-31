import { motion } from "framer-motion";
import ServiceCard from "./ServiceCard";
import ServicesHeader from "./ServicesHeader";
import { services } from "./servicesData";
import { Link } from "react-router-dom";
import { ArrowRight, MessageSquare } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function ServicesSection() {
  const { isDark } = useTheme();

  return (
    <section
      id="services"
      className="relative overflow-hidden py-32 lg:py-40"
      style={{
        background: isDark ? "#0B1120" : "#ffffff",
      }}
    >
      {/* ── Background decorations ───────────────────────── */}
      {/* Top-left glow */}
      <div
        className="pointer-events-none absolute -left-32 top-20 h-[500px] w-[500px] rounded-full blur-[140px]"
        style={{
          background: isDark
            ? "rgba(37,99,235,0.10)"
            : "rgba(37,99,235,0.06)",
        }}
      />
      {/* Bottom-right glow */}
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-[500px] w-[500px] rounded-full blur-[150px]"
        style={{
          background: isDark
            ? "rgba(56,189,248,0.08)"
            : "rgba(56,189,248,0.05)",
        }}
      />
      {/* Center glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[180px]"
        style={{
          background: isDark
            ? "rgba(37,99,235,0.04)"
            : "rgba(37,99,235,0.025)",
        }}
      />
      {/* Grid pattern */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: isDark
            ? "linear-gradient(to right,#2563eb 1px,transparent 1px),linear-gradient(to bottom,#2563eb 1px,transparent 1px)"
            : "linear-gradient(to right,#2563eb 1px,transparent 1px),linear-gradient(to bottom,#2563eb 1px,transparent 1px)",
          backgroundSize: "56px 56px",
          opacity: isDark ? 0.025 : 0.03,
        }}
      />
      {/* Top fade */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{
          background: isDark
            ? "linear-gradient(to bottom, #0B1120, transparent)"
            : "linear-gradient(to bottom, #ffffff, transparent)",
        }}
      />
      {/* Bottom fade */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{
          background: isDark
            ? "linear-gradient(to top, #0B1120, transparent)"
            : "linear-gradient(to top, #ffffff, transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <ServicesHeader />

        {/* Cards Grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-24 text-center"
        >
          {/* Separator */}
          <div className="flex items-center justify-center gap-4 mb-10">
            <div
              className="h-px w-24 rounded-full"
              style={{
                background: isDark
                  ? "linear-gradient(to right, transparent, rgba(37,99,235,0.4))"
                  : "linear-gradient(to right, transparent, rgba(37,99,235,0.3))",
              }}
            />
            <div
              className="h-2 w-2 rounded-full"
              style={{
                background: isDark ? "rgba(37,99,235,0.6)" : "rgba(37,99,235,0.5)",
              }}
            />
            <div
              className="h-px w-24 rounded-full"
              style={{
                background: isDark
                  ? "linear-gradient(to left, transparent, rgba(37,99,235,0.4))"
                  : "linear-gradient(to left, transparent, rgba(37,99,235,0.3))",
              }}
            />
          </div>

          <p
            className="text-lg font-medium"
            style={{ color: isDark ? "#94a3b8" : "#475569" }}
          >
            Looking for a tailored digital solution?
          </p>
          <p
            className="mt-2 text-sm"
            style={{ color: isDark ? "#64748b" : "#6b7280" }}
          >
            Let's talk about your project and find the perfect service for your business.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-105 hover:shadow-blue-500/40"
            >
              <MessageSquare size={18} />
              Schedule a Consultation
            </Link>

            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 font-medium transition-all duration-300 hover:scale-105"
              style={{
                background: isDark ? "rgba(255,255,255,0.04)" : "#f8fafc",
                border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid #e2e8f0",
                color: isDark ? "#cbd5e1" : "#374151",
                boxShadow: isDark ? "none" : "0 1px 4px rgba(0,0,0,0.06)",
              }}
            >
              View Our Work
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}