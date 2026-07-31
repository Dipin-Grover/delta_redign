import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Sparkles,
  MessageSquare,
  Code2,
} from "lucide-react";
import { services } from "./servicesData";
import { useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";

/* ── Animation variants ────────────────────────────── */
const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

/* ── Breadcrumb ─────────────────────────────────────── */
function Breadcrumb({ title, isDark }) {
  return (
    <nav className="flex items-center gap-2 text-sm" style={{ color: isDark ? "#64748b" : "#64748b" }}>
      <Link
        to="/"
        className="transition-colors hover:text-blue-600"
        style={{ color: isDark ? "#64748b" : "#6b7280" }}
      >
        Home
      </Link>
      <ChevronRight size={14} style={{ opacity: 0.4 }} />
      <Link
        to="/services"
        className="transition-colors hover:text-blue-600"
        style={{ color: isDark ? "#64748b" : "#6b7280" }}
      >
        Services
      </Link>
      <ChevronRight size={14} style={{ opacity: 0.4 }} />
      <span style={{ color: isDark ? "#e2e8f0" : "#1e293b", fontWeight: 500 }}>{title}</span>
    </nav>
  );
}

/* ── Main Component ─────────────────────────────────── */
export default function ServiceDetail() {
  const { slug } = useParams();
  const { isDark } = useTheme();
  const service = services.find((s) => s.slug === slug);

  const bg = isDark ? "#0B1120" : "#ffffff";
  const cardBg = isDark ? "#0f172a" : "#ffffff";
  const cardBorder = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const innerBg = isDark ? "rgba(255,255,255,0.03)" : "#f8fafc";
  const innerBorder = isDark ? "rgba(255,255,255,0.06)" : "#f1f5f9";
  const textPrimary = isDark ? "#ffffff" : "#0f172a";
  const textSecondary = isDark ? "#94a3b8" : "#475569";
  const textMuted = isDark ? "#64748b" : "#6b7280";

  // Use solid pastel in light, transparent in dark
  const accentBg = isDark ? service?.colorLight : service?.colorBg;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-4"
        style={{ background: bg }}
      >
        <h2 className="text-2xl font-semibold" style={{ color: textPrimary }}>
          Service not found
        </h2>
        <Link
          to="/services"
          className="flex items-center gap-1 text-blue-600 hover:underline"
        >
          <ArrowLeft size={16} /> Back to Services
        </Link>
      </div>
    );
  }

  const Icon = service.icon;
  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <div className="min-h-screen" style={{ background: bg }}>
      {/* ── Hero ──────────────────────────────────────── */}
      <div className="relative overflow-hidden pt-32 pb-24">
        {/* Background blobs */}
        <div
          className="pointer-events-none absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full blur-[130px]"
          style={{
            background: service.color,
            opacity: isDark ? 0.15 : 0.08,
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full blur-[120px]"
          style={{
            background: service.color,
            opacity: isDark ? 0.10 : 0.06,
          }}
        />

        {/* Grid pattern */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right,#2563eb 1px,transparent 1px),linear-gradient(to bottom,#2563eb 1px,transparent 1px)",
            backgroundSize: "52px 52px",
            opacity: isDark ? 0.025 : 0.03,
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Breadcrumb title={service.title} isDark={isDark} />
          </motion.div>

          <div className="mt-10 flex flex-col lg:flex-row lg:items-start lg:gap-20">
            {/* Left: text */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="flex-1 max-w-2xl"
            >
              {/* Badge */}
              <motion.div variants={fadeUp}>
                <div
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] mb-7"
                  style={{
                    background: accentBg,
                    borderColor: `${service.color}35`,
                    color: service.color,
                  }}
                >
                  <Sparkles size={13} />
                  {service.count}
                </div>
              </motion.div>

              {/* Title */}
              <motion.h1
                variants={fadeUp}
                className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[3.5rem] leading-[1.05]"
                style={{ color: textPrimary }}
              >
                {service.title}
              </motion.h1>

              {/* Tagline */}
              <motion.p
                variants={fadeUp}
                className="mt-4 text-2xl font-medium tracking-[-0.02em]"
                style={{ color: service.color }}
              >
                {service.tagline}
              </motion.p>

              {/* Overview */}
              <motion.p
                variants={fadeUp}
                className="mt-6 text-[17px] leading-8"
                style={{ color: textSecondary }}
              >
                {service.overview}
              </motion.p>

              {/* Tags */}
              <motion.div variants={fadeUp} className="mt-7 flex flex-wrap gap-2.5">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full px-4 py-1.5 text-sm font-medium"
                    style={{
                      background: isDark ? "rgba(255,255,255,0.05)" : "#f1f5f9",
                      border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid #e2e8f0",
                      color: textSecondary,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>

              {/* CTA buttons */}
              <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${service.color}, ${service.color}cc)`,
                    boxShadow: `0 8px 30px ${service.color}35`,
                  }}
                >
                  <MessageSquare size={17} />
                  Get Started
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-medium transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    background: isDark ? "rgba(255,255,255,0.05)" : "#f8fafc",
                    border: isDark ? "1px solid rgba(255,255,255,0.12)" : "1px solid #e2e8f0",
                    color: isDark ? "#cbd5e1" : "#374151",
                    boxShadow: isDark ? "none" : "0 1px 4px rgba(0,0,0,0.06)",
                  }}
                >
                  <ArrowLeft size={16} />
                  All Services
                </Link>
              </motion.div>
            </motion.div>

            {/* Right: stat cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-14 lg:mt-0 flex flex-col gap-5 lg:min-w-[260px]"
            >
              {/* Icon card */}
              <div
                className="flex items-center gap-5 rounded-3xl p-6"
                style={{
                  background: accentBg,
                  border: `1px solid ${service.color}30`,
                }}
              >
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl"
                  style={{
                    background: isDark ? `${service.color}30` : `${service.color}20`,
                    border: `1px solid ${service.color}40`,
                  }}
                >
                  <Icon size={32} style={{ color: service.color }} />
                </div>
                <div>
                  <div className="text-sm font-medium" style={{ color: textMuted }}>Service Area</div>
                  <div className="mt-1 text-lg font-semibold" style={{ color: textPrimary }}>
                    {service.title}
                  </div>
                </div>
              </div>

              {/* Stat 1 */}
              <div
                className="rounded-3xl p-6"
                style={{
                  background: cardBg,
                  border: `1px solid ${cardBorder}`,
                  boxShadow: isDark ? "none" : "0 2px 12px rgba(0,0,0,0.06)",
                }}
              >
                <div className="text-sm" style={{ color: textMuted }}>{service.stat1.label}</div>
                <div
                  className="mt-1 text-4xl font-bold tracking-[-0.04em]"
                  style={{ color: service.color }}
                >
                  {service.stat1.value}
                </div>
              </div>

              {/* Stat 2 */}
              <div
                className="rounded-3xl p-6"
                style={{
                  background: cardBg,
                  border: `1px solid ${cardBorder}`,
                  boxShadow: isDark ? "none" : "0 2px 12px rgba(0,0,0,0.06)",
                }}
              >
                <div className="text-sm" style={{ color: textMuted }}>{service.stat2.label}</div>
                <div
                  className="mt-1 text-4xl font-bold tracking-[-0.04em]"
                  style={{ color: service.color }}
                >
                  {service.stat2.value}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Main Content ──────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-6 pb-32 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">

          {/* Left: Features + Process */}
          <div className="lg:col-span-2 space-y-10">

            {/* Features */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="rounded-[28px] p-8 lg:p-10"
              style={{
                background: cardBg,
                border: `1px solid ${cardBorder}`,
                boxShadow: isDark ? "none" : "0 2px 16px rgba(0,0,0,0.06)",
              }}
            >
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{ background: accentBg }}
                >
                  <CheckCircle2 size={19} style={{ color: service.color }} />
                </div>
                <h2 className="text-xl font-semibold tracking-tight" style={{ color: textPrimary }}>
                  What's Included
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <motion.div
                    key={feature.title}
                    variants={fadeUp}
                    className="flex gap-4 rounded-2xl p-5 transition-all duration-300 hover:shadow-md"
                    style={{
                      background: innerBg,
                      border: `1px solid ${innerBorder}`,
                    }}
                  >
                    <div
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                      style={{ background: accentBg }}
                    >
                      <div
                        className="h-2 w-2 rounded-full"
                        style={{ background: service.color }}
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-[15px]" style={{ color: textPrimary }}>
                        {feature.title}
                      </div>
                      <div className="mt-1 text-sm leading-6" style={{ color: textMuted }}>
                        {feature.desc}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Process */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="rounded-[28px] p-8 lg:p-10"
              style={{
                background: cardBg,
                border: `1px solid ${cardBorder}`,
                boxShadow: isDark ? "none" : "0 2px 16px rgba(0,0,0,0.06)",
              }}
            >
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{ background: accentBg }}
                >
                  <ArrowRight size={19} style={{ color: service.color }} />
                </div>
                <h2 className="text-xl font-semibold tracking-tight" style={{ color: textPrimary }}>
                  Our Process
                </h2>
              </motion.div>

              <div className="relative">
                {/* Vertical line */}
                <div
                  className="absolute left-[18px] top-5 bottom-5 w-0.5 rounded-full"
                  style={{ background: `${service.color}25` }}
                />

                <div className="space-y-6">
                  {service.process.map((step, i) => (
                    <motion.div
                      key={step}
                      variants={fadeUp}
                      className="flex items-center gap-5 pl-1"
                    >
                      {/* Step circle */}
                      <div
                        className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold shadow-sm"
                        style={{
                          background: i === 0 ? service.color : (isDark ? "#0f172a" : "#ffffff"),
                          borderColor: service.color,
                          color: i === 0 ? "#ffffff" : service.color,
                        }}
                      >
                        {i + 1}
                      </div>
                      <div
                        className="flex-1 rounded-2xl px-5 py-3.5"
                        style={{
                          background: innerBg,
                          border: `1px solid ${innerBorder}`,
                        }}
                      >
                        <span className="font-medium text-[15px]" style={{ color: textPrimary }}>
                          {step}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Stack + CTA + Other Services */}
          <div className="space-y-8">

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-[28px] p-7"
              style={{
                background: cardBg,
                border: `1px solid ${cardBorder}`,
                boxShadow: isDark ? "none" : "0 2px 12px rgba(0,0,0,0.06)",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{ background: accentBg }}
                >
                  <Code2 size={18} style={{ color: service.color }} />
                </div>
                <h3 className="text-base font-semibold" style={{ color: textPrimary }}>
                  Technology Stack
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {service.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200"
                    style={{
                      background: innerBg,
                      border: `1px solid ${innerBorder}`,
                      color: textSecondary,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative overflow-hidden rounded-[28px] p-7"
              style={{
                background: isDark
                  ? `linear-gradient(135deg, ${service.color}18 0%, ${service.color}08 100%)`
                  : `linear-gradient(135deg, ${service.colorBg} 0%, #ffffff 100%)`,
                border: `1px solid ${service.color}30`,
              }}
            >
              {/* Glow */}
              <div
                className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full blur-[60px]"
                style={{
                  background: service.color,
                  opacity: isDark ? 0.3 : 0.15,
                }}
              />

              <div className="relative z-10">
                <div
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest mb-5"
                  style={{ background: accentBg, color: service.color }}
                >
                  <Sparkles size={11} />
                  Free Consultation
                </div>

                <h3 className="text-lg font-semibold leading-snug" style={{ color: textPrimary }}>
                  Ready to transform your business with {service.title}?
                </h3>

                <p className="mt-3 text-sm leading-6" style={{ color: textSecondary }}>
                  Schedule a free 30-minute consultation with our experts and get a custom proposal.
                </p>

                <Link
                  to="/contact"
                  className="mt-6 flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.03]"
                  style={{
                    background: service.color,
                    boxShadow: `0 6px 24px ${service.color}40`,
                  }}
                >
                  <MessageSquare size={16} />
                  Talk to an Expert
                  <ArrowRight size={15} className="ml-auto" />
                </Link>
              </div>
            </motion.div>

            {/* Other Services */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-[28px] p-7"
              style={{
                background: cardBg,
                border: `1px solid ${cardBorder}`,
                boxShadow: isDark ? "none" : "0 2px 12px rgba(0,0,0,0.06)",
              }}
            >
              <h3 className="text-base font-semibold mb-5" style={{ color: textPrimary }}>
                Explore Other Services
              </h3>

              <div className="space-y-3">
                {otherServices.map((s) => {
                  const OtherIcon = s.icon;
                  const otherBg = isDark ? s.colorLight : s.colorBg;
                  return (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      className="group flex items-center gap-4 rounded-2xl p-4 transition-all duration-300 hover:shadow-sm"
                      style={{
                        background: innerBg,
                        border: `1px solid ${innerBorder}`,
                      }}
                    >
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                        style={{ background: otherBg }}
                      >
                        <OtherIcon size={18} style={{ color: s.color }} />
                      </div>
                      <span
                        className="text-sm font-medium transition-colors"
                        style={{ color: textSecondary }}
                      >
                        {s.title}
                      </span>
                      <ChevronRight
                        size={15}
                        className="ml-auto transition-transform duration-300 group-hover:translate-x-1"
                        style={{ color: textMuted }}
                      />
                    </Link>
                  );
                })}

                <Link
                  to="/services"
                  className="flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-medium transition-all duration-300 hover:text-blue-600 mt-2"
                  style={{
                    border: `1px dashed ${isDark ? "rgba(255,255,255,0.12)" : "#e2e8f0"}`,
                    color: textMuted,
                  }}
                >
                  View All Services
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
