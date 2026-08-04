import { motion } from "framer-motion";

export default function WorkflowCard({
  step,
  index,
  isLast,
  activeStep,
}) {
  const Icon = step.icon;

  const isActive = activeStep === index;

  return (
    <motion.div
      className="relative flex flex-col items-center"
      animate={{
        opacity: isActive ? 1 : 0.7,
      }}
      transition={{
        duration: 0.4,
      }}
    >
      {/* Step Number */}

      <span
        className={`
          mb-5
          text-sm
          font-semibold
          tracking-[0.25em]
          transition-all
          duration-500
          ${
            isActive
              ? "text-blue-600"
              : "text-slate-400"
          }
        `}
      >
        {step.number}
      </span>

      {/* Ripple Circle */}

      <div className="relative flex items-center justify-center">

        {isActive && (
          <>
            {/* Ripple 1 */}

            <motion.span
              className="absolute rounded-full bg-blue-500/15"
              style={{
                width: 80,
                height: 80,
              }}
              animate={{
                scale: [1, 1.6],
                opacity: [0.5, 0],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />

            {/* Ripple 2 */}

            <motion.span
              className="absolute rounded-full bg-blue-500/10"
              style={{
                width: 80,
                height: 80,
              }}
              animate={{
                scale: [1, 2],
                opacity: [0.35, 0],
              }}
              transition={{
                duration: 1.8,
                delay: 0.35,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />

            {/* Ripple 3 */}

            <motion.span
              className="absolute rounded-full bg-blue-500/5"
              style={{
                width: 80,
                height: 80,
              }}
              animate={{
                scale: [1, 2.4],
                opacity: [0.2, 0],
              }}
              transition={{
                duration: 1.8,
                delay: 0.7,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          </>
        )}

        {/* Icon Circle */}

        <motion.div
          animate={{
            scale: isActive ? 1.08 : 1,
            boxShadow: isActive
              ? "0 0 35px rgba(37,99,235,0.18)"
              : "0 10px 25px rgba(15,23,42,.08)",
          }}
          transition={{
            duration: 0.35,
          }}
          className="
            relative
            z-10
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-full
            border
            border-blue-100
            bg-white
          "
        >
          <Icon
            size={34}
            className={
              isActive
                ? "text-blue-600"
                : "text-slate-500"
            }
          />
        </motion.div>
      </div>

      {/* Connecting Line */}

      {!isLast && (
        <div
          className="
            absolute
            top-[74px]
            left-1/2
            h-px
            w-full
            bg-slate-200
            -z-10
          "
        />
      )}

      {/* Title */}

      <motion.h3
        animate={{
          color: isActive ? "#2563eb" : "#0f172a",
          scale: isActive ? 1.03 : 1,
        }}
        transition={{
          duration: 0.35,
        }}
        className="
          mt-8
          text-center
          text-xl
          font-semibold
        "
      >
        {step.title}
      </motion.h3>

      {/* Description */}

      <motion.p
        animate={{
          opacity: isActive ? 1 : 0.65,
          y: isActive ? 0 : 4,
        }}
        transition={{
          duration: 0.35,
        }}
        className="
          mt-4
          max-w-[220px]
          text-center
          leading-7
          text-slate-500
        "
      >
        {step.description}
      </motion.p>
    </motion.div>
  );
}