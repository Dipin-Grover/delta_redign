import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import SectionHeader from "../../components/ui/SectionHeader";
import BlogGrid from "./BlogGrid";

export default function LatestInsightsSection() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}

        <SectionHeader
          eyebrow="LATEST INSIGHTS"
          heading="Insights That Drive Digital Innovation"
          description="Stay updated with technology trends, engineering best practices, and business insights from our experts."
        />

        {/* Blog Grid */}

        <div className="mt-20">
          <BlogGrid />
        </div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            delay: 0.3,
          }}
          className="mt-20 flex justify-center"
        >
          <button
            className="
              group
              inline-flex
              items-center
              gap-3
              rounded-full
              border
              border-blue-200
              bg-white
              px-7
              py-3
              text-sm
              font-semibold
              text-blue-600
              transition-all
              duration-300
              hover:border-blue-500
              hover:bg-blue-600
              hover:text-white
              hover:shadow-lg
            "
          >
            View All Insights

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
      </div>
    </section>
  );
}