import { motion } from "framer-motion";

import { industries } from "../Industries/industriesData";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function IndustryFilter({
  activeIndustry,
  setActiveIndustry,
}) {


    const scrollRef = useRef(null);

const scrollLeft = () => {
  scrollRef.current?.scrollBy({
    left: -350,
    behavior: "smooth",
  });
};

const scrollRight = () => {
  scrollRef.current?.scrollBy({
    left: 350,
    behavior: "smooth",
  });
};
  return (
    <div className="mb-20">

      {/* Header */}

      <div className="mb-8 flex items-end justify-between">

  <div>
    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
      Browse by Industry
    </p>

    <h3 className="mt-3 text-3xl font-bold text-slate-900">
      Explore Our Work
    </h3>
  </div>

  {/* Navigation Buttons */}

  <div className="flex items-center gap-3">

    <button
      onClick={scrollLeft}
      className="
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-full
        border
        border-slate-200
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:border-blue-500
        hover:text-blue-600
        hover:shadow-md
      "
    >
      <ChevronLeft size={18} />
    </button>

    <button
      onClick={scrollRight}
      className="
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-full
        border
        border-slate-200
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:border-blue-500
        hover:text-blue-600
        hover:shadow-md
      "
    >
      <ChevronRight size={18} />
    </button>

  </div>

</div>

      {/* Scroll Container */}

      <div
      ref={scrollRef}
        className="
          flex
    gap-4
    overflow-x-auto
    scroll-smooth
    pb-4

    scrollbar-hide

    [-ms-overflow-style:none]
    [scrollbar-width:none]

    [&::-webkit-scrollbar]:hidden
    scroll-smooth
    pb-4

    scrollbar-hide

    [-ms-overflow-style:none]
    [scrollbar-width:none]

    [&::-webkit-scrollbar]:hidden
          pb-4

          scrollbar-hide

          [-ms-overflow-style:none]
          [scrollbar-width:none]

          [&::-webkit-scrollbar]:hidden
        "
      >

        {/* ALL */}

        <Chip
          active={activeIndustry === "All"}
          onClick={() => setActiveIndustry("All")}
        >
          All Industries
        </Chip>

        {/* INDUSTRIES */}

        {industries.map((industry) => {

          const Icon = industry.icon;

          return (

            <Chip
              key={industry.id}
              active={activeIndustry === industry.title}
              onClick={() =>
                setActiveIndustry(industry.title)
              }
            >

              <Icon size={18} />

              {industry.title}

            </Chip>

          );

        })}

      </div>

    </div>
  );
}

function Chip({
  children,
  active,
  onClick,
}) {
  return (
    <motion.button
      whileHover={{
        y: -3,
      }}
      whileTap={{
        scale: 0.97,
      }}
      onClick={onClick}
      className={`
        group
        relative
        flex
        shrink-0
        items-center
        gap-3

        rounded-full

        border

        px-6

        py-3

        transition-all

        duration-300

        ${
          active
            ? "border-blue-600 bg-blue-600 text-white shadow-lg"
            : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-600"
        }
      `}
    >
      {children}

      {active && (
        <ChevronRight
          size={16}
          className="opacity-80"
        />
      )}
    </motion.button>
  );
}