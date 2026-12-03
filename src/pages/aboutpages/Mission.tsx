import mission from "../../assets/mission.png"

const Mission = () => {
  return (
    <section className="bg-white px-5 py-20 md:px-10 lg:px-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">

        <div className="order-2 md:order-1">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#94785D]">
     
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#1B411F] md:text-4xl">
            Our Mission
          </h2>

          <p className="mt-3 text-xl text-[#D6A928]" dir="rtl">
            رسالتنا
          </p>

          <p className="mt-6 leading-8 text-gray-600">
            Our mission is to promote sound, authentic and
            beneficial Arabic and Islamic education, foster good
            character and moral discipline, encourage the practical
            application of Islamic teachings, and create opportunities
            for spiritual growth, intellectual development and
            community enlightenment.
          </p>

          <p className="mt-5 leading-8 text-gray-600">
            We are committed to nurturing individuals who combine
            beneficial knowledge with excellent manners, sincere
            worship, humility, discipline and service to humanity.
          </p>
        </div>

        <div className="order-1 overflow-hidden rounded-2xl bg-[#E8E2D8] md:order-2">
          <img
            src={mission}
            alt="Our Mission"
            className="h-87.5 w-full object-cover md:h-107.5"
          />
        </div>

      </div>
    </section>
  );
};

export default Mission;
