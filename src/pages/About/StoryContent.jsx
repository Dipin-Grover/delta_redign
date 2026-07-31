import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { fadeUp, staggerContainer, viewportConfig } from "../../utils/motionVariants";

const values = [
  {
    title: "Our Mission",
    description:
      "Build scalable, secure and high-performing software that helps businesses innovate with confidence.",
  },
  {
    title: "Our Vision",
    description:
      "Become the technology partner that organizations trust to accelerate digital transformation worldwide.",
  },
  {
    title: "Our Commitment",
    description:
      "Deliver every project with transparency, engineering excellence and long-term support.",
  },
];

export default function StoryContent() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className="flex flex-col"
    >
      {/* Badge */}

      <motion.div variants={fadeUp}>
        <span className="badge badge-brand">
          WHY DELTA IT
        </span>
      </motion.div>

      {/* Heading */}

      <motion.h2
        variants={fadeUp}
        className="
        mt-6
        text-5xl
        font-bold
        leading-tight
        tracking-tight
        text-slate-900
        "
      >
        Building{" "}
        <span className="gradient-text">
          Reliable
        </span>{" "}
        Digital Products That Scale.
      </motion.h2>

      {/* Description */}

      <motion.p
        variants={fadeUp}
        className="
        mt-6
        text-lg
        leading-8
        text-muted
        max-w-xl
        "
      >
        For over a decade we've partnered with startups,
        enterprises and global businesses to design,
        build and scale secure digital products that
        create measurable business value.
      </motion.p>

      {/* Values */}

      <motion.div
        variants={fadeUp}
        className="mt-12 space-y-8"
      >
        {values.map((item) => (
          <div
            key={item.title}
            className="flex gap-5"
          >
            <div
              className="
              mt-1
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              bg-emerald-50
              "
            >
              <CheckCircle2
                className="text-emerald-600"
                size={20}
              />
            </div>

            <div>
              <h4 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h4>

              <p className="mt-2 leading-7 text-muted">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* CTA */}

      <motion.div
        variants={fadeUp}
        className="mt-12"
      >
        <button className="btn btn-primary btn-lg group">
          Learn More About Us

          <ArrowRight
            size={18}
            className="
            transition-transform
            duration-300
            group-hover:translate-x-1
            "
          />
        </button>
      </motion.div>
    </motion.div>
  );
}