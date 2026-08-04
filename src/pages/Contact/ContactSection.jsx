import { motion } from "framer-motion";

import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 py-28 lg:py-36">
      {/* Top Glow */}
      <div className="absolute left-[-150px] top-[-100px] h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[160px]" />

      {/* Bottom Glow */}
      <div className="absolute bottom-[-120px] right-[-120px] h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[160px]" />

      {/* Grid Pattern */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.025]
          [background-image:linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)]
          [background-size:38px_38px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full border border-cyan-200 bg-cyan-50 px-5 py-2 text-sm font-semibold text-cyan-600">
            Contact Us
          </span>

          <h2 className="mt-7 text-4xl font-bold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
            Let's Build Your Next
            <span className="block text-cyan-600">
              Digital Experience
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Have an idea or project in mind? We'd love to hear from you.
            Tell us about your vision and we'll get back to you within one business day.
          </p>
        </motion.div>

        {/* Main Layout */}
        <div className="grid items-start gap-12 lg:grid-cols-[340px_1fr]">
          <ContactInfo />

          <ContactForm />
        </div>
      </div>
    </section>
  );
}