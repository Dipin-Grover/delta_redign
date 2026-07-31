import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

export default function ServiceCard({ service, index }) {
  const Icon = service.icon;
  const { isDark } = useTheme();

  // Use solid pastel in light mode, transparent rgba in dark mode
  const accentBg = isDark ? service.colorLight : service.colorBg;
  const accentBorder = isDark ? `${service.color}30` : `${service.color}40`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.07, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="group relative isolate flex flex-col overflow-hidden rounded-[28px] transition-all duration-500 hover:-translate-y-2"
      style={{
        background: isDark
          ? "linear-gradient(to bottom, #0f172a, #0a1120)"
          : "linear-gradient(to bottom, #ffffff, #f8fafc)",
        border: isDark
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid rgba(0,0,0,0.08)",
        boxShadow: isDark
          ? "0 4px 32px rgba(0,0,0,0.3)"
          : "0 4px 24px rgba(0,0,0,0.07), 0 1px 4px rgba(0,0,0,0.04)",
      }}
    >
      {/* Hover glow top */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{ background: isDark ? service.colorLight : service.colorBg }}
      />

      {/* Hover glow bottom */}
      <div
        className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full blur-[70px] opacity-0 group-hover:opacity-60 transition-opacity duration-700"
        style={{ background: isDark ? service.colorLight : service.colorBg }}
      />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col p-7">

        {/* Top row: icon + count badge */}
        <div className="flex items-start justify-between">
          {/* Icon container */}
          <motion.div
            whileHover={{ rotate: 8, scale: 1.1 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
            className="flex h-[60px] w-[60px] items-center justify-center rounded-2xl shadow-sm transition-all duration-300"
            style={{
              background: accentBg,
              border: `1px solid ${accentBorder}`,
            }}
          >
            <Icon size={26} style={{ color: service.color }} />
          </motion.div>

          {/* Count badge */}
          <div
            className="rounded-full border px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em]"
            style={{
              background: accentBg,
              borderColor: accentBorder,
              color: service.color,
            }}
          >
            {service.count}
          </div>
        </div>

        {/* Title */}
        <h3
          className="mt-6 text-xl font-semibold tracking-[-0.025em] leading-tight"
          style={{ color: isDark ? "#ffffff" : "#0f172a" }}
        >
          {service.title}
        </h3>

        {/* Description */}
        <p
          className="mt-3 text-[15px] leading-7 line-clamp-2"
          style={{ color: isDark ? "#94a3b8" : "#475569" }}
        >
          {service.description}
        </p>

        {/* Tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full px-3 py-1 text-[11px] font-medium"
              style={{
                background: isDark ? "rgba(255,255,255,0.06)" : "#f1f5f9",
                border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid #e2e8f0",
                color: isDark ? "#94a3b8" : "#475569",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex-1" />

        {/* Divider */}
        <div
          className="my-5 h-px"
          style={{
            background: isDark
              ? "linear-gradient(to right, transparent, rgba(255,255,255,0.07), transparent)"
              : "linear-gradient(to right, transparent, rgba(0,0,0,0.08), transparent)",
          }}
        />

        {/* Footer CTA */}
        <Link
          to={`/services/${service.slug}`}
          className="flex items-center gap-2 text-sm font-medium transition-all duration-300 self-start group/link"
          style={{ color: isDark ? "#94a3b8" : "#475569" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = service.color;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = isDark ? "#94a3b8" : "#475569";
          }}
        >
          View Details
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>

      {/* Bottom accent bar */}
      <span
        className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
        style={{
          background: `linear-gradient(90deg, ${service.color}, ${service.color}88, ${service.color})`,
        }}
      />

      {/* Hover border glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          boxShadow: isDark
            ? `0 0 0 1px ${service.color}30, 0 20px 60px ${service.color}15`
            : `0 0 0 1.5px ${service.color}40, 0 20px 60px ${service.color}12`,
        }}
      />
    </motion.article>
  );
}