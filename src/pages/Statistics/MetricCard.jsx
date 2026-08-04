import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

export default function MetricCard({
  icon: Icon,
  value,
  title,
  description,
  badge,
  progress,
  type,
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{
        duration: 0.35,
        ease: "easeOut",
      }}
      className="
        group
        relative
        flex
        min-h-[250px]
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
        transition-all
        duration-300
        hover:border-blue-400
        hover:shadow-xl
      "
    >
      {/* Background Glow */}
      <div
        className="
          absolute
          -right-10
          -top-10
          h-32
          w-32
          rounded-full
          bg-blue-100/40
          blur-3xl
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
      />

      {/* Icon */}
      <div
        className="
          mb-6
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          bg-blue-50
          text-blue-600
        "
      >
        <Icon size={22} />
      </div>

      {/* Metric */}
      <h3
        className="
          text-[52px]
          font-bold
          leading-none
          tracking-tight
          text-slate-900
        "
      >
        {value}
      </h3>

      {/* Title */}
      <h4
        className="
          mt-2
          text-lg
          font-semibold
          text-slate-900
        "
      >
        {title}
      </h4>

      {/* Description */}
      <p
        className="
          mt-2
          text-sm
          leading-6
          text-slate-500
        "
      >
        {description}
      </p>

      {/* Progress Bar */}
      {type === "progress" && (
        <div className="mt-6">
          <div className="mb-2 flex justify-between text-xs font-medium text-slate-500">
            <span>Retention</span>
            <span>{progress}%</span>
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{
                width: `${progress}%`,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 1.2,
              }}
              className="
                h-full
                rounded-full
                bg-blue-600
              "
            />
          </div>
        </div>
      )}

      {/* Bottom Badge */}
      {badge && (
        <div
          className="
            mt-auto
            flex
            items-center
            gap-2
            pt-6
          "
        >
          <div
            className="
              flex
              h-7
              w-7
              items-center
              justify-center
              rounded-full
              bg-blue-50
              text-blue-600
            "
          >
            <TrendingUp size={14} />
          </div>

          <span
            className="
              text-xs
              font-semibold
              tracking-wide
              text-blue-700
            "
          >
            {badge}
          </span>
        </div>
      )}
    </motion.div>
  );
}