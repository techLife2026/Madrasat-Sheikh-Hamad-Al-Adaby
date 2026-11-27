import MembershipForm from "./MembershipForm";

const Enrol = () => {
  return (
    <>
    
    <section className="w-full bg-white px-6 py-16">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 rounded-2xl border border-[#E6D7B5]  px-6 py-12 text-center">

        <p className="font-semibold tracking-widest text-[#B58A24]">
          ADMISSIONS
        </p>

        <h2 className="text-3xl font-bold text-[#07532F] md:text-4xl">
          Enrol Now
        </h2>

        <p className="max-w-2xl text-base leading-8 text-[#292929]">
          Give your child the opportunity to learn Arabic and Islamic studies,
          develop good manners and grow in the understanding of the Qur'an.
        </p>

        {/* <a
          href="#membership"
          className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#07532F] px-8 py-3 font-semibold text-white transition-colors hover:bg-[#064326]"
        >
          Enrol Now <span>→</span>
        </a> */}

      </div>
    </section>
    <MembershipForm/>
    </>
  );
};

export default Enrol;