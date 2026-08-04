import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock3 } from "lucide-react";

export default function BlogCard({
  image,
  category,
  title,
  description,
  readTime,
  date,
}) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:border-blue-300
        hover:shadow-xl
      "
    >
      {/* Image */}

      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="
            h-52
            w-full
            object-cover
            transition-transform
            duration-500
            group-hover:scale-105
          "
        />
      </div>

      {/* Content */}

      <div className="p-5">
        {/* Category */}

        <span
          className="
            inline-flex
            items-center
            rounded-full
            bg-blue-50
            px-3
            py-1
            text-[11px]
            font-semibold
            tracking-wide
            text-blue-700
          "
        >
          {category}
        </span>

        {/* Title */}

        <h3
          className="
            mt-4
            line-clamp-2
            text-xl
            font-bold
            leading-snug
            text-slate-900
            transition-colors
            duration-300
            group-hover:text-blue-600
          "
        >
          {title}
        </h3>

        {/* Description */}

        <p
          className="
            mt-3
            line-clamp-2
            text-sm
            leading-6
            text-slate-500
          "
        >
          {description}
        </p>

        {/* Meta */}

        <div
          className="
            mt-5
            flex
            items-center
            gap-5
            text-xs
            text-slate-500
          "
        >
          <div className="flex items-center gap-1.5">
            <Clock3 size={14} />
            <span>{readTime}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Calendar size={14} />
            <span>{date}</span>
          </div>
        </div>

        {/* Divider */}

        <div className="my-5 h-px bg-slate-100" />

        {/* CTA */}

        <button
          className="
            flex
            items-center
            gap-2
            text-sm
            font-semibold
            text-blue-600
            transition-all
            duration-300
            group-hover:gap-3
          "
        >
          <span>Read Article</span>

          <ArrowRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>
      </div>
    </motion.article>
  );
}