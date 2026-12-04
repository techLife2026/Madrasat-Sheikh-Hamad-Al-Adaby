
import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function MembershipForm() {
  const [formData, setFormData] = useState({
    full_name: "",
    gender: "",
    date_of_birth: "",
    phone: "",
    whatsapp: "",
    occupation: "",
    address: "",
    area_of_interest: "",
    educational_background: "",
    motivation: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSubmitting(true);
    setMessage("");

    try {
      await emailjs.send(
       import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          ...formData,
          from_name: formData.full_name,
          from_email: "Membership Application",
          message: formData.motivation,
          to_email: "feoitechcomputerservices@gmail.com",
          form_type: "Membership Application",
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setIsSuccess(true);
      setMessage("Your membership application has been submitted successfully!");

      setFormData({
        full_name: "",
        gender: "",
        date_of_birth: "",
        phone: "",
        whatsapp: "",
        occupation: "",
        address: "",
        area_of_interest: "",
        educational_background: "",
        motivation: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setIsSuccess(false);
      setMessage("Failed to submit your application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-[#24532F] px-5 py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white">
            Membership & Participation
          </h2>
          <p className="mt-3 text-gray-300">
            Anyone interested in joining or becoming part of our Madrasat is
            invited to complete this form.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-10 rounded-2xl border border-[#E6D7B5] bg-white p-6 shadow-sm md:p-10"
        >
          {/* Personal Information */}
          <div>
            <h3 className="mb-6 border-b border-[#E6D7B5] pb-3 text-xl font-bold text-[#07532F]">
              Personal Information
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label>Full Name</label>
                <input
                  required
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  type="text"
                  placeholder="Enter your full name"
                  className="form-input"
                />
              </div>

              <div>
                <label>Gender</label>
                <select
                  required
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option value="">Select gender</option>
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>

              <div>
                <label>Date of Birth (Optional)</label>
                <input
                  name="date_of_birth"
                  value={formData.date_of_birth}
                  onChange={handleChange}
                  type="date"
                  className="form-input"
                />
              </div>

              <div>
                <label>Phone Number</label>
                <input
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  type="tel"
                  placeholder="Enter phone number"
                  className="form-input"
                />
              </div>

              <div>
                <label>WhatsApp Number</label>
                <input
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  type="tel"
                  placeholder="Enter WhatsApp number"
                  className="form-input"
                />
              </div>

              <div>
                <label>Occupation (If Applicable)</label>
                <input
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  type="text"
                  placeholder="Your occupation"
                  className="form-input"
                />
              </div>

              <div className="md:col-span-2">
                <label>Residential Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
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

            <select
              required
              name="area_of_interest"
              value={formData.area_of_interest}
              onChange={handleChange}
              className="form-input"
            >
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

          {/* Educational Background and Motivation */}
          <div>
            <h3 className="mb-6 border-b border-[#E6D7B5] pb-3 text-xl font-bold text-[#07532F]">
              Educational Background & Motivation
            </h3>

            <div className="space-y-5">
              <div>
                <label>
                  Previous Arabic or Islamic Educational Background
                </label>
                <textarea
                  name="educational_background"
                  value={formData.educational_background}
                  onChange={handleChange}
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
                  required
                  name="motivation"
                  value={formData.motivation}
                  onChange={handleChange}
                  rows={8}
                  placeholder="Write your reason for joining..."
                  className="form-input"
                />
              </div>
            </div>
          </div>

          {message && (
            <p
              className={`rounded-lg p-4 text-center ${
                isSuccess
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-[#07532F] py-4 font-semibold text-white transition hover:bg-[#064326] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Submitting..." : "Submit Application →"}
          </button>
        </form>
      </div>
    </section>
  );
}
