import React from "react";
import { motion } from "framer-motion";

export default function StatsPanel() {

  const stats = [
    {
      number: "350+",
      label: "Projects Delivered",
    },
    {
      number: "98%",
      label: "Client Satisfaction",
    },
    {
      number: "12+",
      label: "Years Experience",
    },
    {
      number: "80+",
      label: "Technology Experts",
    },
  ];

  return (

    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4 }}
      className="
      relative
      overflow-hidden
      rounded-[32px]
      border
      border-white/60
      bg-white/70
      backdrop-blur-xl
      shadow-[0_30px_80px_rgba(16,185,129,.12)]
      p-8
      "
    >

      {/* ================= Background Glow ================= */}

      <div
        className="
        absolute
        -top-32
        -right-20
        w-72
        h-72
        rounded-full
        bg-emerald-300/20
        blur-[100px]
        "
      />

      {/* ================= Actual Content ================= */}

      <div className="relative z-10">

        {/* Header */}

        <div className="flex items-center justify-between mb-10">

          <div>

            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
              Enterprise Performance
            </p>

            <h3 className="text-xl font-semibold mt-2 text-slate-900">
              Digital Excellence
            </h3>

          </div>

          <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5">

            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>

            <span className="text-sm font-medium text-emerald-600">
              LIVE
            </span>

          </div>

        </div>

        {/* Stats Grid */}

        <div className="grid grid-cols-2 gap-6">

          {stats.map((item) => (

            <div
              key={item.label}
              className="
              rounded-2xl
              border
              border-slate-100
              bg-white/80
              p-6
              "
            >

              <h2 className="text-4xl font-bold text-slate-900">
                {item.number}
              </h2>

              <p className="mt-2 text-slate-500">
                {item.label}
              </p>

            </div>

          ))}

        </div>

      </div>

    </motion.div>

  );
}