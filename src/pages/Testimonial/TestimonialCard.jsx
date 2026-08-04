export default function TestimonialCard({ testimonial, active }) {
  return (
    <div
      className={`
        w-[420px]
flex-shrink-0
        flex-shrink-0
        rounded-3xl
        bg-white
        p-8
        transition-all
        duration-500

        ${
          active
            ? "scale-100 opacity-100 shadow-2xl -translate-y-4"
            : "scale-90 opacity-50 shadow-lg"
        }
      `}
    >
      <div className="flex items-center gap-4">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="h-16 w-16 rounded-full object-cover"
        />

        <div>
          <h3 className="text-lg font-semibold">
            {testimonial.name}
          </h3>

          <p className="text-sm text-slate-500">
            {testimonial.role}
          </p>
        </div>
      </div>

      <p className="mt-6 leading-7 text-slate-600">
        {testimonial.review}
      </p>
    </div>
  );
}