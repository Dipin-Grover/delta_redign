import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="
        group
        overflow-hidden
        rounded-[28px]
        border
        border-slate-200
        bg-white
        shadow-md
        hover:border-blue-200
        hover:shadow-xl
        transition-all
        duration-500
      "
    >
      {/* Image */}

      <div className="relative h-56 overflow-hidden">

        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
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
            "
          >
            Project Image
          </div>
        )}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/35
            via-transparent
            to-transparent
          "
        />
      </div>

      {/* Content */}

      <div className="p-6">

        <h3 className="text-xl font-semibold text-slate-900">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-slate-600">
          {project.description}
        </p>

        {/* Tech */}

        <div className="mt-5 flex flex-wrap gap-2">

          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="
                rounded-full
                bg-blue-50
                px-3
                py-1
                text-xs
                font-medium
                text-blue-700
              "
            >
              {tech}
            </span>
          ))}

        </div>

        {/* CTA */}

        <button
          className="
            mt-6
            flex
            items-center
            gap-2
            text-sm
            font-semibold
            text-blue-600
          "
        >
          View Project

          <ArrowUpRight
            size={17}
            className="
              transition-transform
              duration-300
              group-hover:translate-x-1
              group-hover:-translate-y-1
            "
          />
        </button>

      </div>
    </motion.div>
  );
}