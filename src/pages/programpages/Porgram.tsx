import { BiSolidHandRight } from "react-icons/bi";
import quran from "../../assets/Quranic-Studies.png"
import arabic from "../../assets/arabic language.png"
import islamic from "../../assets/Islamic Studies.jpg"
import clases from  "../../assets/classes.png"
import learn from  "../../assets/learning.png"
import lectures from  "../../assets/islamicletures.png"
import senemar from  "../../assets/islamicsenemar.png"
import reciting from  "../../assets/reciting.png"
import competition from  "../../assets/compention.png"
import other from  "../../assets/other.png"
import program from  "../../assets/Programme.png"



const educationalProgrammes = [
  {
    title: " Qur’anic Studies",
    arabic: "الدراسات القرآنية",
    image: quran,
    description:
      "Our Qur’anic Studies programme is dedicated to teaching students the proper recitation, memorisation and understanding of the Holy Qur’an.",
    topics: [
      "التجويد (Tajweed): Learning the rules and proper methods of Qur’anic recitation.",
      "حفظ القرآن الكريم (Hifz al-Qur’an): Qur’an memorisation, revision and retention.",
      "تلاوة القرآن الكريم (Tilawah al-Qur’an): Proper, fluent and accurate recitation of the Holy Qur’an.",
    ],
  },
  {
    title: " Arabic Language",
    arabic: "اللغة العربية",
    image: arabic,
    description:
      "Our Arabic Language programme aims to equip students with the necessary skills to read, write, speak and understand Arabic effectively.",
    topics: [
      "القراءة (Al-Qira’ah): Reading Arabic correctly and fluently.",
      "الكتابة (Al-Kitabah): Developing Arabic writing skills.",
      "المحادثة (Al-Muhadathah): Speaking and communicating in Arabic.",
      "الفهم (Al-Fahm): Understanding Arabic words, sentences and expressions.",
    ],
  },
  {
    title: " Islamic Studies",
    arabic: "الدراسات الإسلامية",
    image: islamic,
    description:
      "Our Islamic Studies programme provides students with essential and beneficial knowledge of Islam to strengthen their faith, worship, understanding and practical application of Islamic teachings.",
    topics: [
      "العقيدة والتوحيد (Al-Aqidah wat-Tawheed): Islamic creed and the belief in the Oneness of Allah.",
      "الفقه (Al-Fiqh): Islamic jurisprudence, acts of worship and essential rulings of Islamic practice.",
      "الحديث (Al-Hadith): The sayings, teachings, actions and guidance of Prophet Muhammad ﷺ.",
      "السيرة النبوية (As-Seerah an-Nabawiyyah): The life, character, teachings and exemplary conduct of Prophet Muhammad ﷺ.",
      "التفسير (At-Tafseer): The explanation, meanings, lessons and guidance of the Holy Qur’an.",
      "Other essential Islamic sciences and beneficial topics as required.",
    ],
  },
  {
    title: " Children and Teenagers' Classes",
    arabic: "دروس الأطفال والناشئة",
    image: clases,
    description:
      "We provide educational classes specifically designed for children and teenagers to nurture their Islamic knowledge, Qur’anic skills, Arabic language abilities, good manners and moral upbringing from an early age.",
    extra:
      "Our aim is to raise a generation of knowledgeable, disciplined, God-conscious and morally upright Muslims.",
  },
  {
    title: " Flexible Learning Options",
    arabic: "أنظمة الدراسة",
    image: learn,
    description:
      "To accommodate learners with different schedules and needs, our programmes are available through the following learning arrangements:",
    topics: [
      "Weekend Classes (دروس نهاية الأسبوع): Classes organised during weekends to accommodate students and learners who are busy during weekdays.",
      "After-School Classes (دروس ما بعد المدرسة): Classes organised after regular school hours to provide additional Arabic and Islamic education.",
      "Personal / Individual Classes (دروس خاصة): Individualised learning sessions arranged when necessary, depending on the learner’s needs and availability.",
    ],
  },
];

const activities = [
  {
    title: " Islamic Lectures",
    arabic: "المحاضرات الإسلامية",
    image: lectures,
    description:
      "Organising Islamic lectures and enlightenment programmes to educate Muslims on essential aspects of Islam, worship, morality, family life and everyday religious responsibilities.",
  },
  {
    title: " Islamic Seminars",
    arabic: "الندوات الإسلامية",
    image: senemar,
    description:
      "Conducting seminars and educational gatherings aimed at promoting Islamic knowledge, spiritual development, community awareness and intellectual growth.",
  },
  {
    title: " Qur’anic Recitation",
    arabic: "تلاوة القرآن الكريم",
    image: reciting,
    description:
      "Encouraging proper Qur’anic recitation, learning, memorisation and adherence to the rules of Tajweed.",
  },
  {
    title: " Qur’anic Recitation Competitions",
    arabic: "مسابقات تلاوة القرآن الكريم",
    image: competition,
    description:
      "Organising Qur’anic competitions to encourage participants to improve their recitation, memorisation, confidence and knowledge of the Holy Qur’an.",
  },
  {
    title: " Ramadan Tafseer Programme",
    arabic: "برنامج التفسير الرمضاني",
    image: program,
    description:
      "Organising special Ramadan Tafseer programmes to enlighten Muslims on the meanings, lessons, guidance and wisdom contained in the Holy Qur’an.",
  },
  {
    title: " Other Islamic Events and Programmes",
    arabic: "الأنشطة والمناسبات الإسلامية الأخرى",
    image: other,
    description:
      "Organising and participating in other important Islamic gatherings, educational programmes, religious events and community activities aimed at promoting Islam, unity, beneficial knowledge and good character.",
  },
];

// Reusable image area
const ProgrammeImage = ({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) => {
  return (
    <div className="h-56 w-full overflow-hidden bg-[#E8E2D8]">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
    </div>
  );
};

const Programmes = () => {
  return (
    <main className="bg-[#FAF8F3] text-[#292A25]">

      {/* EDUCATIONAL PROGRAMMES */}
      <section className="px-5 py-20 md:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#94785D]">
     
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#1B411F] md:text-5xl">
              Our Educational Programmes
            </h2>

            <p
              className="mt-3 text-xl text-[#D6A928]"
              dir="rtl"
            >
              برامجنا التعليمية
            </p>

            <p className="mt-6 text-base leading-8 text-gray-600">
              At Madrasat Sheikh Hamad Al-Adaby, Institute of Arabic
              and Islamic Studies, we offer educational programmes
              designed to promote Qur’anic learning, Arabic language
              proficiency, sound Islamic knowledge, moral development
              and spiritual growth. Our programmes are structured to
              accommodate children, teenagers and interested learners.
            </p>
          </div>

          {/* Programme Cards */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {educationalProgrammes.map((item) => (
              <article
                key={item.title}
                className="group overflow-hidden rounded-2xl border border-[#E8E2D8] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <ProgrammeImage
                  src={item.image}
                  alt={item.title}
                />

                <div className="p-6 md:p-7">
                  <h3 className="text-xl font-bold text-[#1B411F] flex gap-1">
                    <BiSolidHandRight className=" text-2xl lg:text-4xl text-orange-400" />{item.title}
                  </h3>

                  <p
                    className="mt-2 text-lg text-[#D6A928]"
                    dir="rtl"
                  >
                    {item.arabic}
                  </p>

                  <p className="mt-5 text-sm leading-7 text-gray-600">
                   {item.description}
                  </p>

                  {item.topics && (
                    <div className="mt-6 border-t border-gray-100 pt-5">
                      <h4 className="mb-4 text-sm font-bold text-[#4A3B32]">
                        Our Areas of Study
                      </h4>

                      <ul className="space-y-3">
                        {item.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-start gap-3 text-sm leading-7 text-gray-600"
                          >
                            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#D6A928]" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.extra && (
                    <p className="mt-5 border-t border-gray-100 pt-5 text-sm font-medium leading-7 text-[#1B411F]">
                      {item.extra}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMMES AND ACTIVITIES */}
      <section className="bg-[#1B411F] px-5 py-20 text-white md:px-10 lg:px-20">
        <div className="mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D8C6AD]">
       
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              Our Programmes and Activities
            </h2>

            <p
              className="mt-3 text-xl text-[#D6A928]"
              dir="rtl"
            >
              أنشطتنا وبرامجنا
            </p>

            <p className="mt-6 text-base leading-8 text-white/75">
              The Madrasat currently organises and participates
              in the following programmes and activities:
            </p>
          </div>

          {/* Activities Cards */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {activities.map((item) => {
                return (
                    <article
                        key={item.title}
                        className="group overflow-hidden rounded-2xl border border-white/10 bg-white/6 transition duration-300 hover:-translate-y-2 hover:bg-white/12"
                    >
                        <ProgrammeImage
                            src={item.image}
                            alt={item.title} />

                        <div className="p-6 md:p-7">
                            <h3 className="text-xl font-bold text-white flex gap-1">
                                <BiSolidHandRight className=" text-2xl lg:text-4xl text-orange-400" />{item.title}
                            </h3>

                            <p
                                className="mt-2 text-lg text-[#D6A928]"
                                dir="rtl"
                            >
                                {item.arabic}
                            </p>

                            <p className="mt-5 text-sm leading-7 text-white/75">
                                {item.description}
                            </p>
                        </div>
                    </article>
                );
            })}
          </div>

        </div>
      </section>
    </main>
  );
};

export default Programmes;
