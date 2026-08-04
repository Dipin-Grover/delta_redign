import Carousel from "./Carousel";
import testimonials from "./testimonialsData";

export default function TestimonialsSection() {
  return (
    <section className="py-28">

      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="text-cyan-500 font-semibold">
            Testimonials
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            What Our Clients Say
          </h2>

        </div>

        <Carousel testimonials={testimonials} />

      </div>

    </section>
  );
}