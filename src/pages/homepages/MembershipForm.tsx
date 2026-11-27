// import { useState } from "react";

export default function MembershipForm() {
  return (
    <section className="bg-[#24532F] px-5 py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-[white]">
            Membership & Participation
          </h2>
          <p className="mt-3 text-gray-400">
            Anyone interested in joining or becoming part of our Madrasat is
            invited to complete this form.
          </p>
        </div>

        <form className="space-y-10 rounded-2xl border border-[#E6D7B5] bg-white p-6 shadow-sm md:p-10">
          {/* Personal Information */}
          <div>
            <h3 className="mb-6 border-b border-[#E6D7B5] pb-3 text-xl font-bold text-[#07532F]">
              Personal Information
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="form-input"
                />
              </div>

              <div>
                <label>Gender</label>
                <select className="form-input">
                  <option value="">Select gender</option>
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>

              <div>
                <label>Date of Birth (Optional)</label>
                <input type="date" className="form-input" />
              </div>

              <div>
                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter phone number"
                  className="form-input"
                />
              </div>

              <div>
                <label>WhatsApp Number</label>
                <input
                  type="tel"
                  placeholder="Enter WhatsApp number"
                  className="form-input"
                />
              </div>

              <div>
                <label>Occupation (If Applicable)</label>
                <input
                  type="text"
                  placeholder="Your occupation"
                  className="form-input"
                />
              </div>

              <div className="md:col-span-2">
                <label>Residential Address</label>
                <textarea
                  rows={3}
                  placeholder="Enter your residential address"
                  className="form-input"
                />
              </div>
            </div>
          </div>

          {/* Area of Interest */}
         

            <div>
              <h3 className="mb-3 text-xl font-bold text-[#07532F]">
                Area of Interest
              </h3>

              <p className="mb-3 text-sm text-gray-600">
                Select your preferred area of interest.
              </p>

              <select className="form-input">
                <option value="">Choose an area of interest</option>
                <option>Arabic Studies</option>
                <option>Qur'anic Recitation</option>
                <option>Qur'an Memorisation</option>
                <option>Islamic Studies</option>
                <option>Islamic Lectures and Seminars</option>
                <option>Volunteering</option>
                <option>Supporting the Madrasat</option>
                <option>Other</option>
              </select>
            </div>

        
          {/* Background and Motivation */}
          <div>
            <h3 className="mb-6 border-b border-[#E6D7B5] pb-3 text-xl font-bold text-[#07532F]">
              Educational Background & Motivation
            </h3>

            <div className="space-y-5">
              <div>
                <label>Previous Arabic or Islamic Educational Background</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your previous studies (if applicable)"
                  className="form-input"
                />
              </div>

              <div>
                <label>
                  Why would you like to join Madrasat Sheikh Hamad Al-Adaby?
                </label>
                <textarea
                  rows={8}
                  placeholder="Write your reason for joining..."
                  className="form-input"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#07532F] py-4 font-semibold text-white transition hover:bg-[#064326]"
          >
            Submit Application →
          </button>
        </form>
      </div>
    </section>
  );
}
