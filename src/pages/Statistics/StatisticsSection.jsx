import { motion } from "framer-motion";

import SectionHeader from "../../components/ui/SectionHeader";
import Background from "../Industries/Background";

import Dashboard from "./Dashboard";

export default function StatisticsSection() {
  return (
    <section className="relative overflow-hidden py-32">
      {/* Shared Background */}
      <Background />

      <div className="container mx-auto px-6">
        {/* Section Header */}

        <SectionHeader
          eyebrow="Business Impact"
          heading="Numbers That Build Trust"
          description="Our commitment to innovation, quality and long-term partnerships is reflected in measurable business outcomes."
          className="mb-20"
        />

        {/* Dashboard */}

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
          }}
        >
          <Dashboard />
        </motion.div>
      </div>
    </section>
  );
}