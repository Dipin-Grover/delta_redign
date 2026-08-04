import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function HeroProject({ hero }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="
        overflow-hidden
        rounded-[32px]
        border
        border-slate-200
        bg-white
        shadow-lg
      "
    >
      <div className="grid lg:grid-cols-2">

        {/* IMAGE */}

        <div className="group relative h-[500px] overflow-hidden">

          {hero.image ? (
            <img
              src={hero.image}
              alt={hero.title}
              className="
                h-full
                w-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />
          ) : (
            <div
              className="
                flex
                h-full
                items-center
                justify-center
                bg-gradient-to-br
                from-slate-100
                via-blue-50
                to-slate-100
                text-slate-400
                text-lg
                font-medium
              "
            >
              Hero Project Image
            </div>
          )}

          {/* Overlay */}

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black/50
              via-transparent
              to-transparent
            "
          />

          {/* Industry Badge */}

          <div
            className="
              absolute
              left-6
              top-6
              rounded-full
              bg-white/95
              px-5
              py-2
              text-sm
              font-semibold
              text-blue-600
              shadow-lg
            "
          >
            Featured Project
          </div>

        </div>

        {/* CONTENT */}

        <div className="flex flex-col justify-center p-14">

          <span
            className="
              text-sm
              font-semibold
              uppercase
              tracking-[0.25em]
              text-blue-600
            "
          >
            Case Study
          </span>

          <h2
            className="
              mt-5
              text-5xl
              font-bold
              leading-tight
              text-slate-900
            "
          >
            {hero.title}
          </h2>

          <p
            className="
              mt-8
              text-lg
              leading-8
              text-slate-600
            "
          >
            {hero.description}
          </p>

          {/* Tech Stack */}

          <div className="mt-10 flex flex-wrap gap-3">

            {hero.technologies.map((tech) => (
              <span
                key={tech}
                className="
                  rounded-full
                  border
                  border-blue-100
                  bg-blue-50
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-blue-700
                "
              >
                {tech}
              </span>
            ))}

          </div>

          {/* Button */}

          <button
            className="
              mt-12
              flex
              w-fit
              items-center
              gap-3
              rounded-full
              bg-blue-600
              px-7
              py-4
              text-white
              transition-all
              duration-300
              hover:bg-blue-700
            "
          >
            View Case Study

            <ArrowRight
              size={18}
              className="
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            />
          </button>

        </div>

      </div>
    </motion.div>
  );
}