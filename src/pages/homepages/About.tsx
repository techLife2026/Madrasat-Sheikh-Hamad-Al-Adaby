import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="py-20 px-[5%]">
      <div className="max-w-3xl mx-auto text-center">

        <p className="text-sm font-semibold tracking-widest text-[#1B411F]">
          ABOUT THE MADRASAT
        </p>

        <h2 className="text-3xl font-bold mt-4">
          Madrasat Sheikh Hamad Al-Adaby
        </h2>

        <p className="text-gray-600 leading-8 mt-5">
          An Institute of Arabic and Islamic Studies established in 2024,
          dedicated to teaching authentic Islamic knowledge, Arabic language
          and good character in accordance with the Qur’an and Sunnah.
        </p>

        <p className="text-gray-600 leading-8 mt-3">
          We are committed to nurturing knowledgeable, disciplined
          and morally upright individuals.
        </p>

        <p className="text-xl font-semibold mt-6">
          الأدب فوق العلم
        </p>

        <p className="italic text-gray-500">
          Good Manners Before Knowledge.
        </p>

        <Link
          to="/about"
          className="inline-block mt-8 bg-[#1B411F] text-white px-7 py-3 rounded-full hover:bg-[#24532F] transition"
        >
          Read More →
        </Link>

      </div>
    </section>
  );
}