import girl from "../../assets/girlaladaby.png";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="w-full overflow-hidden bg-white">
      <div className="mx-auto flex max-w-7xl min-h-[85vh] flex-col items-center justify-between gap-14 px-6 py-16 lg:flex-row lg:px-12 lg:py-20">
        {/* LEFT CONTENT */}
        <div className="flex w-full flex-col items-start lg:w-[52%]">
          <h1 className="text-3xl font-extrabold leading-tight text-[#24532F] sm:text-4xl lg:text-6xl">
            Madrasat Sheikh Hamad Al-Adaby
          </h1>

          <p
            dir="rtl"
            className="mt-4 lg:pr-20 text-xl font-bold leading-relaxed text-[#C5A51B] sm:text-2xl lg:text-3xl"
          >
            مدرسة الشيخ أحمد الأدبية للدراسات العربية والإسلامية
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#292D27] sm:text-4xl lg:text-5xl">
            Cultivating Minds That Carry{" "}
            <span className="text-[#94785D]">Knowledge with Humility.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-[#626A60] lg:text-lg">
            The Madrasah teaches Arabic and Islamic studies, helping children
            learn to recite the Qur'an fluently with understanding and develop
            good morals.
          </p>

          {/* BUTTONS */}
          <div className="mt-9 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <Link
              to="/enrol"
              className="rounded-lg bg-[#24532F] px-7 py-4 text-center text-base font-semibold text-white shadow-md transition duration-300 hover:bg-[#183C22]"
            >
              Admission in Progress
            </Link>

            <Link
              to="/program"
              className="rounded-lg border-2 border-[#24532F] px-7 py-4 text-center text-base font-semibold text-[#24532F] transition duration-300 hover:bg-[#24532F] hover:text-white"
            >
              View Our Programmes
            </Link>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex w-full justify-center lg:w-[43%]">
          <div className="absolute bottom-0 h-[90%] w-[85%] rounded-[45%_45%_20%_20%] bg-[#E9DFC9]"></div>

          <img
            src={girl}
            alt="Student of Madrasat Sheikh Hamad Al-Adaby"
            className="relative z-10 h-100 w-full max-w-117.5 rounded-t-full rounded-b-2xl object-cover object-top shadow-xl sm:h-125"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
