import SectionHeader from "../../components/ui/SectionHeader";

import Background from "../Industries/Background";
import CenterLogo from "../Industries/CenterLogo";
import OrbitRing from "../Industries/OrbitRing";
import { industries } from "../Industries/industriesData";
import Planet from "../Industries/Planet";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const INNER_RADIUS = 200;
const OUTER_RADIUS = 300;

const INNER_ANGLES = [-90, 0, 90, 180];
const OUTER_ANGLES = [-135, -45, 45, 135];

function shuffle(array) {
  const arr = [...array];

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
}

export default function IndustriesSection() {
  const [visibleIndustries, setVisibleIndustries] = useState([]);

  useEffect(() => {
    const generateIndustries = () => {
      const shuffled = shuffle(industries);

      const selected = shuffled.slice(0, 8);

      const positioned = selected.map((industry, index) => ({
        ...industry,
        radius: index < 4 ? INNER_RADIUS : OUTER_RADIUS,
        angle:
          index < 4
            ? INNER_ANGLES[index]
            : OUTER_ANGLES[index - 4],
      }));

      setVisibleIndustries(positioned);
    };

    generateIndustries();

    const interval = setInterval(generateIndustries, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-visible py-32">
      <Background />

      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="Industries"
          heading="Industries We Empower"
          description="Building premium digital products for businesses across modern industries."
          className="mb-24"
        />

        <div
          className="
            relative
            mx-auto
            w-[760px]
            h-[760px]
            flex
            items-center
            justify-center
          "
        >
          {/* Orbit Rings */}
          <OrbitRing radius={300} />
          <OrbitRing radius={200} />

          {/* Center Logo */}
          <CenterLogo />

          <AnimatePresence mode="wait">
            {visibleIndustries.map((industry) => (
              <motion.div
                key={`${industry.id}-${industry.angle}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{
                  duration: 0.5,
                  ease: "easeInOut",
                }}
              >
                <Planet {...industry} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}