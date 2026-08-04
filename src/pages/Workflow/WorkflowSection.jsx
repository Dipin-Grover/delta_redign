import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import SectionHeader from "../../components/ui/SectionHeader";
import Background from "../Industries/Background";
import WorkflowCard from "./WorkflowCard";
import { workflow } from "./workflowData";

export default function WorkflowSection() {

  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % workflow.length);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden py-36">

      <Background />

      <div className="container relative z-10 mx-auto px-6">

        <SectionHeader
          eyebrow="WORKFLOW"
          heading="How We Build Exceptional Products"
          description="Every successful digital product follows a structured engineering process focused on quality, speed and long-term scalability."
          className="mb-24"
        />

        {/* Desktop */}

        <div className="hidden lg:block relative">

          {/* Background Line */}

          <div
            className="
              absolute
              top-[72px]
              left-[10%]
              w-[80%]
              h-[3px]
              rounded-full
              bg-blue-100
            "
          />

          {/* Animated Line */}

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{
              scaleX: (activeStep + 1) / workflow.length,
            }}
            transition={{
              duration: 0.6,
            }}
            style={{ originX: 0 }}
            className="
              absolute
              top-[72px]
              left-[10%]
              w-[80%]
              h-[3px]
              rounded-full
              bg-gradient-to-r
              from-blue-600
              via-cyan-400
              to-blue-600
            "
          />

          <div className="grid grid-cols-5 gap-6 relative z-10">

            {workflow.map((step, index) => (
              <WorkflowCard
                key={step.id}
                step={step}
                index={index}
                isLast={index === workflow.length - 1}
                activeStep={activeStep}
              />
            ))}

          </div>

        </div>

        {/* Mobile */}

        <div className="lg:hidden flex flex-col gap-12">

          {workflow.map((step, index) => (
            <WorkflowCard
              key={step.id}
              step={step}
              index={index}
              isLast={true}
              activeStep={activeStep}
            />
          ))}

        </div>

      </div>

    </section>
  );
}