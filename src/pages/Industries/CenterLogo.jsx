import logo from "../../assets/images/company_logo.png";

export default function CenterLogo() {
  return (
    <div
      className="
        absolute
        left-1/2
        top-1/2
        -translate-x-1/2
        -translate-y-1/2
        w-40
        h-40
        rounded-full
        bg-white
        border border-blue-100
        shadow-[0_20px_60px_rgba(37,99,235,0.18)]
        flex
        items-center
        justify-center
        z-50
        p-6
      "
    >
      <img
        src={logo}
        alt="Delta IT"
        className="w-full h-full object-contain"
      />
    </div>
  );
}