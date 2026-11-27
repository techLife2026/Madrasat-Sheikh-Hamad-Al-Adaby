// import React from 'react'
import {
  BookOpen,
  GraduationCap,
  Users,
  HandHeart,
  HeartHandshake,
  UsersRound,
  UserRound,
} from "lucide-react";
const joinOptions = [
  "Apply to Join",
  "Apply to Join",
  "Share Your Knowledge",
  "Volunteer With Us",
  "Support Our Mission",
  "Enquire for Your Child",
];


const Joins = [
    
     
     {
        id: 1,
        title: "Knowledge Seekers",
        description:
      "Individuals seeking beneficial Arabic and Islamic knowledge.",
        icon: BookOpen
    },
     {
        id: 2,
        title: "Students & Learners",
        description:
      "Those interested in Arabic and Islamic studies",
        icon: GraduationCap
    },
    {
        id: 3,
        title: "Teachers & Scholars",
        description:
      "Islamic educators willing to share their knowledge.",
        icon: Users
    },
    {
        id: 4,
        title: "Volunteers",
        description:
      "Volunteers willing to assist in our educational and Islamic programmes.",
        icon: HandHeart
    },
     {
        id: 5,
        title: "Supporters",
        description:
      "Individuals interested in supporting the Madrasat's development.",
        icon:  HeartHandshake
    },
     {
        id: 6,
        title: "Parents & Guardians",
        description:
      "Those who encourage Islamic education and moral upbringing.",
        icon:  UserRound
    },
]
const Join = () => {
  return (
    
    <div className=" w-full min-h-140 bg-[#24532F] pb-20  pt-20  lg:pt-20 flex justify-center items-center">
        <div className=" w-[90%] h-[90%] flex flex-col gap-10 ">
            <div>
            <div className="mb-3 text-4xl font-bold text-[white]">
                Who Can Join Us?
            </div>
            <div className=" text-xl font-bold text-[#ffffffe1]">
            There is a place for everyone who wishes to learn, teach and contribute.         
            </div>
            </div>
            <div className=" flex flex-wrap  items-center justify-center gap-7">
                {Joins.map((people, index) =>{ 
                    const Icon = people.icon;
                        return(
                            <div key={people.id} className="rounded-2xl lg:w-110 w-70 h-52 lg:h-50 border border-[#E6D7B5] bg-white p-7">
            <Icon size={30} className="mb-5 text-[#07532F]" />
            <h3 className="mb-3 text-xl font-bold text-[#07532F]">
                {people.title}
            </h3>
            <p className="text-sm leading-7 text-gray-600">
               {people.description} 
            </p>
            
            <a
                href="/enrol"
                className="inline-flex items-center gap-2 font-semibold text-sm text-[#07532F] transition-all hover:gap-2"
            >
               {joinOptions[index]}
                <span>→</span>
            </a>
            </div>
                        )
                })}
            
            </div>
            
        </div>
    </div>
  )
}

export default Join