import { motion } from "framer-motion";
import { contactInfo } from "./contactData";

export default function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="
        rounded-[32px]
        border
        border-slate-200
        bg-white/70
        p-8
        shadow-[0_20px_60px_rgba(15,23,42,.06)]
        backdrop-blur-xl
      "
    >
      <div>
        <span className="text-sm font-semibold tracking-wider uppercase text-cyan-600">
          Contact Information
        </span>

        <h3 className="mt-3 text-3xl font-bold text-slate-900">
          Let's Talk
        </h3>

        <p className="mt-4 leading-7 text-slate-500">
          We'd love to hear about your project.
          Reach out through any of the channels below.
        </p>
      </div>

      <div className="mt-10">
        {contactInfo.map((item) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              whileHover={{ x: 8 }}
              className="
                flex
                items-start
                gap-5
                border-b
                border-slate-200
                py-6
                last:border-none
              "
            >
              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  bg-cyan-500/10
                  text-cyan-600
                "
              >
                <Icon size={22} />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  {item.title}
                </p>

                <h4 className="mt-1 font-semibold text-slate-900">
                  {item.value}
                </h4>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}