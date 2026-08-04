import SectionHeader from "../../components/ui/SectionHeader";

import Background from "../Industries/Background";

import { certifications } from "./certificationsData";

import CertificationCard from "./CertificationCard";

import { motion } from "framer-motion";

export default function CertificationSection() {
  return (
    <section className="relative overflow-hidden py-32">

      <Background />

      <div className="container relative z-10 mx-auto px-6">

        <SectionHeader
          eyebrow="CERTIFICATIONS"
          heading="Trusted by Leading Technology Platforms"
          description="Our expertise is recognized by globally trusted technology partners, ensuring enterprise-grade quality and industry best practices."
          className="mb-20"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="
            grid
            gap-8
            sm:grid-cols-2
            xl:grid-cols-4
          "
        >
          {certifications.map((item) => (
            <CertificationCard
              key={item.id}
              certification={item}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
}