export default function Background() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Left Glow */}
      <div className="absolute -left-40 top-24 h-[420px] w-[420px] rounded-full bg-blue-500/8 blur-[170px]" />

      {/* Right Glow */}
      <div className="absolute -right-40 bottom-10 h-[450px] w-[450px] rounded-full bg-cyan-400/8 blur-[180px]" />

      {/* Grid */}
      <div
        className="
          absolute
          inset-0
          bg-[linear-gradient(to_right,rgba(37,99,235,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.05)_1px,transparent_1px)]
          bg-[size:70px_70px]
        "
      />
    </div>
  );
}