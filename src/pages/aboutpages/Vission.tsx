import vission from "../../assets/vission.png"


const Vision = () => {
  return (
    <section className="bg-[#FAF8F3] px-5 py-20 md:px-10 lg:px-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">

        <div className="overflow-hidden rounded-2xl bg-[#E8E2D8]">
          <img
            src={vission}
            alt="Our Vision"
            className="h-87.5 w-full object-cover md:h-107.5"
          />
        </div>

        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#94785D]">

          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#1B411F] md:text-4xl">
            Our Vision
          </h2>

          <p className="mt-3 text-xl text-[#D6A928]" dir="rtl">
            رؤيتنا
          </p>

          <p className="mt-6 leading-8 text-gray-600">
            To become a reputable and exemplary centre of Arabic
            and Islamic learning that nurtures generations of
            knowledgeable, God-conscious, morally upright,
            disciplined and responsible Muslims who are firmly
            rooted in the Qur’an and Sunnah and who contribute
            positively to the development of Islam and society.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Vision;
