import { motion } from "framer-motion";

export default function ContactCard({
  icon: Icon,
  title,
  value,
  subtitle,
}) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white/70
        p-6
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-cyan-300
        hover:shadow-[0_20px_60px_rgba(6,182,212,.12)]
      "
    >
      {/* Background Glow */}
      <div
        className="
          absolute
          -right-10
          -top-10
          h-28
          w-28
          rounded-full
          bg-cyan-500/10
          blur-3xl
          opacity-0
          transition
          duration-500
          group-hover:opacity-100
        "
      />

      <div className="relative flex items-start gap-5">
        {/* Icon */}
        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            bg-cyan-500/10
            text-cyan-600
            transition-all
            duration-300
            group-hover:rotate-6
            group-hover:scale-110
          "
        >
          <Icon size={24} />
        </div>

        {/* Content */}
        <div className="flex-1">
          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h3 className="mt-1 text-lg font-semibold text-slate-900">
            {value}
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            {subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  );
}