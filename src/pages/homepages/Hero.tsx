
import girl from "../../assets/girlaladaby.png";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="w-full bg-[white] overflow-hidden">
      <div className="max-w-7xl mx-auto min-h-[85vh] px-6 lg:px-12 py-16 lg:py-20 flex flex-col lg:flex-row items-center justify-between gap-14">

        {/* LEFT CONTENT */}
        <div className="w-full lg:w-[52%] flex flex-col items-start">

          <p className="text-[#94785D] font-semibold text-sm md:text-base tracking-[3px] uppercase mb-5">
            Institute of Arabic and Islamic Studies
          </p>

          <h1 className="text-[#24532F] font-extrabold text-3xl sm:text-4xl lg:text-6xl leading-tight">
            Madrasat Sheikh Hamad Al-Adaby
          </h1>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mt-5 text-[#292D27]">
            Cultivating Minds That Carry{" "}
            <span className="text-[#C5A51B]">
              Knowledge with Humility.
            </span>
          </h2>

          <p className="text-[#626A60] text-base lg:text-lg leading-8 mt-6 max-w-xl">
            The Madrasah teaches Arabic and Islamic studies, helping children
            learn to recite the Qur'an fluently with understanding and develop
            good morals.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 mt-9 w-full sm:w-auto">

            <Link
              to="/enrol"
              className="bg-[#24532F] text-white text-base font-semibold px-7 py-4 rounded-lg text-center hover:bg-[#183C22] transition duration-300 shadow-md"
            >
              Admission in Progress
            </Link>

            <Link
              to="/program"
              className="border-2 border-[#24532F] text-[#24532F] text-base font-semibold px-7 py-4 rounded-lg text-center hover:bg-[#24532F] hover:text-white transition duration-300"
            >
              View Our Programmes
            </Link>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full lg:w-[43%] flex justify-center relative">

          <div className="absolute w-[85%] h-[90%] bg-[#E9DFC9] rounded-[45%_45%_20%_20%] bottom-0"></div>

          <img
            src={girl}
            alt="Student of Madrasat Sheikh Hamad Al-Adaby"
            className="relative z-10 w-full max-w-117.5 h-100 sm:h-[500
            px] object-cover object-top rounded-t-full rounded-b-2xl shadow-xl"
          />

        </div>

      </div>
    </section>
  );
};

export default Hero;
