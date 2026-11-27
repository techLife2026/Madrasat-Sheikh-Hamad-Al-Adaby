
import {
  BookOpen,
  Languages,
  Landmark,
  HeartHandshake,
  Sprout,
  GraduationCap,
  CheckCircle2,
  UserRound,
} from "lucide-react";

const programmes = [
  {
    title: "Qur’anic Studies",
    icon: BookOpen,
  },
  {
    title: "Arabic Language",
    icon: Languages,
  },
  {
    title: "Islamic Studies",
    icon: Landmark,
  },
  {
    title: "Character Building",
    icon: UserRound,
  },
];

const learningAreas = [
  { title: "Qur’anic Learning", icon: BookOpen, position: "top" },
  { title: "Arabic Language", icon: Languages, position: "left" },
  { title: "Islamic Studies", icon: Landmark, position: "right" },
  { title: "Good Character", icon: HeartHandshake, position: "bottom" },
];

const values = ["الأدب فوق العلم"];

export default function ImpactSection() {
  return (
    <section className="w-full bg-[#white] px-5 py-20 md:px-10 lg:px-16">
        <div className=" w-full flex flex-col justify-center items-center mb-10">
            <div className=" font-bold text-2xl lg:text-4xl text-[#07532f]">
            Our Services
            </div>
            <p className="mt-5 leading-8 text-gray-600 text-center lg:w-270">At Madrasat Sheikh Hamad Al-Adaby, we provide quality Arabic and Islamic education through structured learning programmes, Qur’anic studies, Islamic lectures, seminars and other beneficial activities that nurture knowledge, good character and spiritual growth.</p>
        </div>
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="relative flex min-h-130 items-center justify-center overflow-hidden rounded-[30px] border-2 border-[#d6a928] bg-[#fff8e9] p-6 shadow-xl">

          {/* Background decoration */}
          <div className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(#d6a928 1.5px, transparent 1.5px)",
              backgroundSize: "25px 25px",
            }}
          />

          {/* Decorative circle */}
          <div className="absolute h-75 w-75 rounded-full border border-[#d6a928] md:h-92.5 md:w-92.5" />

          <div className="absolute h-57.5 w-57.5 rounded-full bg-[#d6a928]/10 md:h-72.5 md
          :w-[290px]" />

          {/* Central image */}
          <div className="relative z-10 flex h-64  w-64 items-center justify-center md:h-80 md:w-80">
            <img
              src="/quran-rehal2.png"
              alt="Open Qur’an on a wooden stand"
              className="h-full w-full object-contain rounded-2xl drop-shadow-2xl"
            />
          </div>

          {/* Learning labels */}
          {learningAreas.map((item) => {
            const Icon = item.icon;

            const positions: Record<string, string> = {
              top: "top-5 left-1/2 -translate-x-1/2",
              left: "left-2 top-1/2 -translate-y-1/2",
              right: "right-2 top-1/2 -translate-y-1/2",
              bottom: "bottom-5 left-1/2 -translate-x-1/2",
            };

            return (
              <div
                key={item.title}
                className={`absolute z-20 flex flex-col items-center gap-2 rounded-2xl border border-[#ead9ae] bg-white/95 px-3 py-3 text-center shadow-lg md:px-5 ${positions[item.position]}`}
              >
                <div className="rounded-full bg-[#07532f] p-2 text-white">
                  <Icon size={20} />
                </div>

                <span className="text-xs font-bold text-[#07532f] md:text-sm">
                  {item.title}
                </span>
              </div>
            );
          })}

          {/* Bottom values */}
          <div className="absolute bottom-3 left-1/2 z-30 flex w-[90%] -translate-x-1/2 items-center justify-center gap-3 rounded-2xl bg-white px-3 py-4 shadow-xl md:gap-6">
            {values.map((value) => (
              <div
                key={value}
                className="flex items-center gap-1 text-xs font-bold text-[#07532f] md:gap-2 md:text-sm"
              >
                <CheckCircle2
                  size={18}
                  className="shrink-0 fill-[#079447] text-white"
                />
                {value}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-10">

          {/* Programme cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {programmes.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group flex items-center gap-4 rounded-2xl border-2 border-[#d6a928] bg-white p-5 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="rounded-xl bg-[#07532f] p-3 text-white transition group-hover:bg-[#d6a928]">
                    <Icon size={27} />
                  </div>

                  <h3 className="font-bold text-[#07532f]">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-[#d6a928]" />
            <Landmark className="text-[#d6a928]" size={28} />
            <div className="h-px flex-1 bg-[#d6a928]" />
          </div>

          {/* Impact values */}
          <div className="grid grid-cols-3 divide-x divide-[#d6a928] text-center">

            <div className="space-y-2 px-2">
              <BookOpen className="mx-auto text-[#07532f]" size={38} />
              <h3 className="text-xl font-bold text-[#07532f] md:text-2xl">
                Learn
              </h3>
              <p className="text-xs text-gray-600 md:text-sm">
                Build Islamic knowledge
              </p>
            </div>

            <div className="space-y-2 px-2">
              <Sprout className="mx-auto text-[#07532f]" size={38} />
              <h3 className="text-xl font-bold text-[#07532f] md:text-2xl">
                Grow
              </h3>
              <p className="text-xs text-gray-600 md:text-sm">
                Develop good character
              </p>
            </div>

            <div className="space-y-2 px-2">
              <GraduationCap className="mx-auto text-[#07532f]" size={38} />
              <h3 className="text-xl font-bold text-[#07532f] md:text-2xl">
                Practice
              </h3>
              <p className="text-xs text-gray-600 md:text-sm">
                Apply what you learn
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
