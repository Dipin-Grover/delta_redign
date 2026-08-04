import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";

export default function CertificationCard({ certification }) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{ duration: 0.3 }}
      className="
        group
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-blue-100
        bg-white/90
        backdrop-blur-xl
        p-8
        shadow-[0_20px_60px_rgba(37,99,235,0.08)]
      "
    >
      {/* Glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
       style={{
  background:
    "radial-gradient(circle at top, rgba(37,99,235,0.15), transparent 70%)",
}}
      />

      <div className="relative z-10 flex flex-col items-center text-center">

        {certification.logo ? (
  <img
    src={certification.logo}
    alt={certification.title}
    className="h-16 object-contain mb-8 transition-transform duration-300 group-hover:scale-105"
  />
) : (
  <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-2xl font-bold text-blue-600">
    {certification.title.charAt(0)}
  </div>
)}

        <h3 className="text-xl font-semibold text-slate-900">
          {certification.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          {certification.subtitle}
        </p>

        {certification.verified && (
          <div
            className="
              mt-8
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-blue-100
              bg-blue-50
              px-4
              py-2
              text-sm
              font-medium
              text-blue-600
            "
          >
            <BadgeCheck size={16} />
            Verified Partner
          </div>
        )}

      </div>
    </motion.div>
  );
}