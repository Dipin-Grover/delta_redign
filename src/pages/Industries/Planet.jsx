const toRad = (deg) => (deg * Math.PI) / 180;

export default function Planet({
  icon: Icon,
  title,
  radius,
  angle,
}) {
  const x = Math.cos(toRad(angle)) * radius;
  const y = Math.sin(toRad(angle)) * radius;

  return (
    <div
      className={`absolute ${radius === 300 ? "z-10" : "z-20"}`}
      style={{
        left: "50%",
        top: "50%",
        transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
      }}
    >
      <div
  className="flex flex-col items-center group cursor-pointer"
  
>

        <div
          className="
            w-20
            h-20
            rounded-full
            bg-white
            dark:bg-[#111827]
            border
            border-blue-200
            shadow-lg
            flex
            items-center
            justify-center
            transition-all
            duration-300
            group-hover:scale-110
            group-hover:-translate-y-2
            group-hover:shadow-[0_0_40px_rgba(37,99,235,.35)]
          "
        >
          <Icon size={30} className="text-blue-600" />
        </div>

        <h4
          className="
            mt-4
            text-sm
            font-semibold
            whitespace-nowrap
            text-center
          "
        >
          {title}
        </h4>

      </div>
    </div>
  );
}