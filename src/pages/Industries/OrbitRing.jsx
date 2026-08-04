export default function OrbitRing({ radius }) {
  return (
    <div
      className="
        absolute
        rounded-full
        border
        border-blue-500/15
      "
      style={{
        width: radius * 2,
        height: radius * 2,
      }}
    />
  );
}