
import ustaz from "../../assets/ustaz.png"
const Founder = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 md:grid-cols-2">

          <div className="overflow-hidden rounded-2xl bg-[#E8E2D8]">
            <img
              src={ustaz}
              alt="Faḍīlat Sheikh Daud Saheed Olarewaju Al-Adaby"
              className="h-100 w-full object-cover md:h-120"
            />
          </div>

          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#94785D]">
              Leadership
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#1B411F] md:text-4xl">
              Founder and Proprietor
            </h2>

            <p className="mt-3 text-xl text-[#94785D]" dir="rtl">
              المؤسس والمدير
            </p>

            <h3 className="mt-6 text-xl font-bold leading-relaxed text-[#1B411F]">
              FAḌĪLAT SHEIKH DAUD SAHEED OLAREWAJU AL-ADABY
            </h3>

            <p className="mt-5 leading-8 text-gray-600">
              Madrasat Sheikh Hamad Al-Adaby, Institute of Arabic
              and Islamic Studies, was established under the vision
              and leadership of Faḍīlat Sheikh Daud Saheed Olarewaju
              Al-Adaby, with a commitment to promoting Arabic and
              Islamic education, moral development, spiritual
              enlightenment, community education and the preservation
              of Islamic values.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Through this vision, the institution seeks to
              contribute to the spread of beneficial knowledge,
              the nurturing of righteous individuals and the
              strengthening of Islamic values in society.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Founder;
