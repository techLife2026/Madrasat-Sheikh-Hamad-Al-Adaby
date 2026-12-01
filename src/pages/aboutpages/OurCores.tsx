
import {
  Heart,
  BookOpen,
  HandHeart,
  Sparkles,
  BookCheck,
  Award,
  Users,
  Handshake,
} from "lucide-react";

const values = [
  {
    number: "01",
    icon: Heart,
    arabic: "التقوى",
    title: "At-Taqwa",
    subtitle: "God-consciousness",
    description:
      "Cultivating consciousness of Allah, sincerity in worship and fear of Allah in all aspects of life.",
  },
  {
    number: "02",
    icon: BookOpen,
    arabic: "العلم",
    title: "Al-Ilm",
    subtitle: "Knowledge",
    description:
      "Promoting the pursuit of beneficial, authentic and comprehensive Arabic and Islamic knowledge.",
  },
  {
    number: "03",
    icon: HandHeart,
    arabic: "الأدب",
    title: "Al-Adab",
    subtitle: "Good Manners",
    description:
      "Instilling humility, respect, discipline, kindness, good conduct and moral uprightness. We believe that good manners are the adornment of knowledge.",
  },
  {
    number: "04",
    icon: Sparkles,
    arabic: "الإخلاص",
    title: "Al-Ikhlas",
    subtitle: "Sincerity",
    description:
      "Encouraging sincerity in worship, learning, teaching, service and every good deed, seeking the pleasure of Allah alone.",
  },
  {
    number: "05",
    icon: BookCheck,
    arabic: "العمل",
    title: "Al-Amal",
    subtitle: "Practical Application",
    description:
      "Encouraging the application of beneficial knowledge in daily life through righteous deeds, good conduct and obedience to Allah.",
  },
  {
    number: "06",
    icon: Award,
    arabic: "الإتقان",
    title: "Al-Itqan",
    subtitle: "Excellence",
    description:
      "Striving for excellence, diligence, commitment and quality in teaching, learning, leadership and service.",
  },
  {
    number: "07",
    icon: Users,
    arabic: "الأخوة والوحدة",
    title: "Al-Ukhuwwah wal-Wahdah",
    subtitle: "Brotherhood and Unity",
    description:
      "Promoting love, unity, mutual respect, cooperation, peaceful coexistence and solidarity among Muslims.",
  },
  {
    number: "08",
    icon: Handshake,
    arabic: "خدمة الإسلام والمجتمع",
    title: "Khidmatul-Islam wal-Mujtama'",
    subtitle: "Service to Islam and Society",
    description:
      "Encouraging the service of Islam, humanity and society through beneficial knowledge, wisdom, compassion and positive contributions.",
  },
];

const CoreValues = () => {
  return (
    <section className="bg-[white] px-5 py-20 md:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#94785D]">

          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#1B411F] md:text-5xl">
            Our Core Values
          </h2>

          <p
            className="mt-3 text-xl text-[#D6A928]"
            dir="rtl"
          >
            قيمنا ومبادئنا
          </p>

          <p className="mt-6 text-base leading-8 text-gray-600">
            We are guided by the following Islamic values and
            principles, which form the foundation of our teachings,
            activities, conduct and institutional identity.
          </p>
        </div>

        {/* Core Values Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={value.number}
                className="group rounded-2xl border border-[#E8E2D8] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
              >
                {/* Number and Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F0E8] text-[#94785D] transition group-hover:bg-[#1B411F] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <span className="text-sm font-semibold text-[#C8B69E]">

                  </span>
                </div>

                {/* Arabic */}
                <h3
                  className="mt-7 text-2xl font-bold text-[#1B411F]"
                  dir="rtl"
                >
                  {value.arabic}
                </h3>

                {/* English Title */}
                <h4 className="mt-3 text-lg font-bold text-[#292A25]">
                  {value.title}
                </h4>

                <p className="mt-1 text-sm font-medium text-[#D6A928]">
                  {value.subtitle}
                </p>

                {/* Description */}
                <p className="mt-5 text-sm leading-7 text-gray-600">
                  {value.description}
                </p>

                <div className="group">
  <div className="mt-6 h-1 w-12 rounded-full bg-[#D6A928] transition-all duration-500 ease-in-out group-hover:w-20" />
</div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default CoreValues;
