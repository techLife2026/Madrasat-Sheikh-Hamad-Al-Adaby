
import { Link } from "react-router-dom";
import {
  BookOpen,
  Languages,
  GraduationCap,
  Users,
  CalendarDays,
  Presentation,
  Trophy,
  MoonStar,
  CalendarHeart,
} from "lucide-react";

// EDUCATIONAL PROGRAMMES
const programmes = [
  {
    title: "Qur’anic Studies",
    description: "Tajweed, Qur’an memorisation and proper recitation.",
    icon: BookOpen,
  },
  {
    title: "Arabic Language",
    description: "Reading, writing, speaking and understanding Arabic.",
    icon: Languages,
  },
  {
    title: "Islamic Studies",
    description: "Aqeedah, Fiqh, Hadith, Seerah and Tafseer.",
    icon: GraduationCap,
  },
  {
    title: "Children & Teenagers",
    description: "Islamic education and good moral upbringing.",
    icon: Users,
  },
  {
    title: "Flexible Learning",
    description: "Weekend, after-school and individual classes.",
    icon: CalendarDays,
  },
];

// PROGRAMMES AND ACTIVITIES
const activities = [
  {
    title: "Islamic Lectures",
    description: "Sharing beneficial Islamic knowledge.",
    icon: Presentation,
  },
  {
    title: "Islamic Seminars",
    description: "Educational and spiritual gatherings.",
    icon: Users,
  },
  {
    title: "Qur’anic Recitation",
    description: "Encouraging proper Qur’anic reading.",
    icon: BookOpen,
  },
  {
    title: "Qur’anic Competitions",
    description: "Promoting memorisation and recitation skills.",
    icon: Trophy,
  },
  {
    title: "Ramadan Tafseer",
    description: "Exploring the meanings and guidance of the Qur’an.",
    icon: MoonStar,
  },
  {
    title: "Islamic Events",
    description: "Beneficial religious and community programmes.",
    icon: CalendarHeart,
  },
];

export default function Programmes() {
  return (
    <div>

      {/* EDUCATIONAL PROGRAMMES */}
      <section className="px-[5%] py-20">

        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold tracking-widest text-[#1B411F]">
            OUR EDUCATIONAL PROGRAMMES
          </p>

          <h2 className="text-3xl md:text-4xl text-[#07532F]  font-bold mt-4">
            Learning the Qur’an, Understanding Islam, Building Character.
          </h2>

          <p className="text-gray-600 leading-7 mt-5">
            We provide quality Arabic and Islamic education for
            children, teenagers and other learners.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {programmes.map((item) => (
            <div
              key={item.title}
              className="p-7 rounded-xl border border-[#1B411F]/15 hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <item.icon
                size={32}
                strokeWidth={1.7}
                className="text-[#1B411F]"
              />

              <h3 className="text-xl font-bold text-[#1B411F] mt-5">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-7 mt-3">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/program"
            className="inline-flex items-center gap-2 rounded-full bg-[#1B411F] text-white px-7 py-3 hover:bg-[#24532F] transition"
          >
            Explore Our Programmes →
          </Link>
        </div>

      </section>


      {/* PROGRAMMES AND ACTIVITIES */}
      <section className="bg-[#1B411F] text-white px-[5%] py-20">

        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold tracking-widest text-white/70">
            OUR PROGRAMMES & ACTIVITIES
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            Knowledge, Community and Spiritual Development.
          </h2>

          <p className="text-white/75 leading-7 mt-5">
            We organise educational and Islamic activities that promote
            beneficial knowledge, community awareness and spiritual growth.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {activities.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/20 p-7 hover:bg-white/10 hover:-translate-y-1 transition duration-300"
            >
              <item.icon
                size={32}
                strokeWidth={1.7}
                className="text-white"
              />

              <h3 className="text-xl font-bold mt-5">
                {item.title}
              </h3>

              <p className="text-white/70 leading-7 mt-3">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/program"
            className="inline-flex items-center gap-2 rounded-full bg-white text-[#1B411F] px-7 py-3 font-semibold hover:bg-gray-200 transition"
          >
            Discover Our Activities →
          </Link>
        </div>

      </section>

    </div>
  );
}
