import Background from "./Background";
import OrbitRing from "./OrbitRing";
import Planet from "./Planet";
import CenterLogo from "./CenterLogo";
import { industries } from "./industriesData";

const Industries = () => {

  const outer = industries.filter(
    (i) => i.orbit === "outer"
  );

  const inner = industries.filter(
    (i) => i.orbit === "inner"
  );

  return (
    <section
      className="
      relative
      overflow-hidden
      py-36
      "
    >
      <Background />

      <div className="container mx-auto">

        <div className="text-center mb-24">

          <p className="uppercase tracking-[6px] text-blue-600">
            INDUSTRIES
          </p>

          <h2 className="text-5xl font-semibold mt-6">
            Industries We Empower
          </h2>

        </div>

        <div
          className="
          relative
          w-[700px]
          h-[700px]
          mx-auto
          flex
          items-center
          justify-center
          "
        >

          <OrbitRing radius={260} />

          <OrbitRing radius={170} />

          <CenterLogo />

          {outer.map((item) => (
            <Planet
              key={item.id}
              {...item}
              radius={260}
            />
          ))}

          {inner.map((item) => (
            <Planet
              key={item.id}
              {...item}
              radius={170}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default Industries;