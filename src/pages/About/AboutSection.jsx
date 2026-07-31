import React from "react";
import { motion } from "framer-motion";

import SectionHeader from "../../components/ui/SectionHeader";
import { staggerContainer, fadeUp, viewportConfig } from "../../utils/motionVariants";

import StatsPanel from "./StatsPanel";
import StoryContent from "./StoryContent";
import Timeline from "./Timeline";

export default function AboutSection() {
  return (
    <section className="relative overflow-hidden py-36">

      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0 pointer-events-none">

        {/* Grid */}
        <div className="grid-bg absolute inset-0 opacity-50" />

        {/* Left Glow */}
        <div
          className="
          absolute
          -left-44
          top-28
          w-[480px]
          h-[480px]
          rounded-full
          bg-emerald-400/10
          blur-[150px]
          "
        />

        {/* Right Glow */}

        <div
          className="
          absolute
          right-0
          bottom-0
          w-[520px]
          h-[520px]
          rounded-full
          bg-emerald-300/10
          blur-[170px]
          "
        />

      </div>

      {/* ================= CONTENT ================= */}

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="container relative z-10"
      >

        {/* <SectionHeader

          eyebrow="WHY DELTA IT"

          heading={
            <>
              Building{" "}
              <span className="gradient-text">
                Reliable
              </span>{" "}
              Digital Products That Scale.
            </>
          }

          description="For over a decade we've partnered with startups, enterprises and global businesses to design, build and scale secure digital products that create measurable business value."

        /> */}

        {/* ================= GRID ================= */}

        <motion.div
          variants={fadeUp}
          className="
          mt-24
          grid
          lg:grid-cols-2
          gap-24
          items-center
          "
        >

          <StatsPanel />

          <StoryContent />

        </motion.div>

        {/* ================= TIMELINE ================= */}

        

      </motion.div>

    </section>
  );
}