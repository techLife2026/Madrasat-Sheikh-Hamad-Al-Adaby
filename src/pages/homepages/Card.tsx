
import {
  BookOpen,
  GraduationCap,
  BookMarked,
//   Trophy,
//   Moon,
//   Users,
} from "lucide-react";

const programmes = [
  {
    letter: "A",
    title: "Islamic Lectures",
    description:
      "Organising Islamic lectures to educate Muslims on worship, morality, family life and everyday religious responsibilities.",
    icon: BookOpen,
  },
  {
    letter: "B",
    title: "Islamic Seminars",
    description:
      "Educational gatherings that promote Islamic knowledge, spiritual development, community awareness and intellectual growth.",
    icon: GraduationCap,
  },
  {
    letter: "C",
    title: "Qur'anic Recitation",
    description:
      "Encouraging proper Qur'anic recitation, learning, memorisation and adherence to the rules of Tajweed.",
    icon: BookMarked,
  },
//   {
//     letter: "D",
//     title: "Qur'anic Recitation Competitions",
//     description:
//       "Competitions that encourage better recitation, memorisation, confidence and knowledge of the Holy Qur'an.",
//     icon: Trophy,
//   },
//   {
//     letter: "E",
//     title: "Ramadan Tafseer Programme",
//     description:
//       "Special Ramadan programmes exploring the meanings, lessons, guidance and wisdom of the Holy Qur'an.",
//     icon: Moon,
//   },
//   {
//     letter: "F",
//     title: "Other Islamic Events & Programmes",
//     description:
//       "Participating in Islamic gatherings, educational programmes and community activities that promote unity and good character.",
//     icon: Users,
//   },
];

export default function Programmes() {
  return (
    <section className="bg-[#24532f] px-6 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programmes.map((programme) => {
            const Icon = programme.icon;

            return (
              <article
                key={programme.letter}
                className="group rounded-2xl border border-[#E6D7B5] bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#07532F]/10 text-[#07532F]">
                    <Icon size={28} />
                  </div>

                  <span className="text-4xl font-bold text-[#D6A928]/50">
                
                  </span>
                </div>

                <h3 className="mb-3 text-xl font-bold text-[#07532F]">
                  {programme.title}
                </h3>

                <p className="text-sm leading-7 text-gray-600">
                  {programme.description}
                </p>

                <div className="mt-6 h-1 w-12 rounded-full bg-[#D6A928] transition-all duration-300 group-hover:w-20" />
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
