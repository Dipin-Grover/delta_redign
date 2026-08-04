import { useMemo, useState } from "react";

import SectionHeader from "../../components/ui/SectionHeader";
import Background from "../Industries/Background";

import { latestWork } from "./latestWorkData";

import IndustryFilter from "./IndustryFilter";
import HeroProject from "./HeroProject";
import ProjectGrid from "./ProjectGrid";

export default function LatestWorkSection() {
  /* -------------------------------- */
  /* State                            */
  /* -------------------------------- */

  const [activeIndustry, setActiveIndustry] =
    useState("All");

  /* -------------------------------- */
  /* Filtered Data                    */
  /* -------------------------------- */

  const currentIndustry = useMemo(() => {
    if (activeIndustry === "All") {
      return latestWork[0];
    }

    return latestWork.find(
      (item) => item.industry === activeIndustry
    );
  }, [activeIndustry]);

  return (
    <section className="relative overflow-hidden py-32">
      <Background />

      <div className="container mx-auto px-6">

        <SectionHeader
          eyebrow="Portfolio"
          heading="Our Latest Work"
          description="Explore digital experiences crafted across multiple industries."
          className="mb-20"
        />

        {/* Industry Filter */}

        <IndustryFilter
          activeIndustry={activeIndustry}
          setActiveIndustry={setActiveIndustry}
        />

        {/* Hero */}

        <HeroProject hero={currentIndustry.hero} />

        {/* Divider */}

        <div className="my-20 flex items-center gap-6">

          <div className="h-px flex-1 bg-slate-200" />

          <span
            className="
              whitespace-nowrap
              text-sm
              font-semibold
              uppercase
              tracking-[0.3em]
              text-slate-500
            "
          >
            More Projects
          </span>

          <div className="h-px flex-1 bg-slate-200" />

        </div>

        {/* Grid */}

        <ProjectGrid
          projects={currentIndustry.projects}
        />

      </div>
    </section>
  );
}