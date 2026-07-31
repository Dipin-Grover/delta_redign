export default function SectionBackground() {
  return (
    <>
      {/* Main Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Base */}
        <div className="absolute inset-0 bg-white dark:bg-[#0B1120]" />

        {/* Top Left Glow */}
        <div
          className="
          absolute

          -left-32

          top-20

          h-[500px]

          w-[500px]

          rounded-full

          bg-blue-500/10

          blur-[140px]
        "
        />

        {/* Bottom Right Glow */}

        <div
          className="
          absolute

          -right-32

          bottom-0

          h-[500px]

          w-[500px]

          rounded-full

          bg-sky-400/10

          blur-[150px]
        "
        />

        {/* Center Glow */}

        <div
          className="
          absolute

          left-1/2

          top-1/2

          h-[700px]

          w-[700px]

          -translate-x-1/2

          -translate-y-1/2

          rounded-full

          bg-blue-500/[0.04]

          blur-[180px]
        "
        />

        {/* Grid Pattern */}

        <div
          className="
          absolute

          inset-0

          opacity-[0.025]

          [background-image:linear-gradient(to_right,#2563eb_1px,transparent_1px),linear-gradient(to_bottom,#2563eb_1px,transparent_1px)]

          [background-size:56px_56px]
        "
        />

        {/* Top Fade */}

        <div
          className="
          absolute

          inset-x-0

          top-0

          h-40

          bg-gradient-to-b

          from-white

          to-transparent

          dark:from-[#0B1120]
        "
        />

        {/* Bottom Fade */}

        <div
          className="
          absolute

          inset-x-0

          bottom-0

          h-40

          bg-gradient-to-t

          from-white

          to-transparent

          dark:from-[#0B1120]
        "
        />
      </div>
    </>
  );
}