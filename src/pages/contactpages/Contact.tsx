
import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import emailjs from "@emailjs/browser";
import { MapPin, Phone, Mail, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSubmitting(true);
    setStatus("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          ...formData,
          to_email: "olarewajudaud24@gmail.com",
          form_type: "Contact Us",
        },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setIsSuccess(true);
      setStatus("Your message has been sent successfully. Thank you for contacting us!");

      setFormData({
        from_name: "",
        from_email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setIsSuccess(false);
      setStatus("Failed to send your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full bg-white px-5 py-16">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-[#07532F]">
            CONTACT INFORMATION
          </h1>
          <p className="mt-2 text-2xl text-[#D6A928]">
            معلومات الاتصال
          </p>

          <h2 className="mt-6 text-2xl font-bold text-[#292929]">
            MADRASAT SHEIKH HAMAD AL-ADABY
          </h2>
          <p className="mt-2 text-sm tracking-wider text-gray-600">
            INSTITUTE OF ARABIC AND ISLAMIC STUDIES
          </p>
        </div>

        {/* Contact details and form */}
        <div className="grid gap-8 md:grid-cols-2">

          {/* Contact Information */}
          <div className="rounded-2xl bg-[#07532F] p-8 text-white">
            <h3 className="mb-8 text-2xl font-bold">
              Get in Touch
            </h3>

            <div className="mb-8 flex gap-4">
              <MapPin className="shrink-0 text-[#D6A928]" size={25} />
              <div>
                <h4 className="mb-2 font-bold">Address</h4>
                <p className="text-sm leading-7 text-gray-200">
                  Unique Avenue, Ikingbinshi, Ado-Ekiti,
                  Ekiti State, Nigeria.
                </p>
              </div>
            </div>

            <div className="mb-8 flex gap-4">
              <Phone className="shrink-0 text-[#D6A928]" size={25} />
              <div>
                <h4 className="mb-2 font-bold">CALL / WHATSAPP</h4>
                <a href="tel:09158801395" className="block text-sm hover:text-[#D6A928]">
                  09158801395
                </a>
                <a href="tel:08021163320" className="block text-sm hover:text-[#D6A928]">
                  08021163320
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Mail className="shrink-0 text-[#D6A928]" size={25} />
              <div>
                <h4 className="mb-2 font-bold">EMAIL:</h4>
                <a
                  href="mailto:olarewajudaud24@gmail.com"
                  className="break-all text-sm hover:text-[#D6A928]"
                >
                  olarewajudaud24@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#E6D7B5] bg-white p-8 shadow-sm"
          >
            <h3 className="mb-2 text-2xl font-bold text-[#07532F]">
              Send Us a Message
            </h3>

            <p className="mb-7 text-sm text-gray-500">
              Fill in the form below to get in touch with us.
            </p>

            <div className="mb-5">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Full Name
              </label>
              <input
                required
                name="from_name"
                value={formData.from_name}
                onChange={handleChange}
                type="text"
                placeholder="Enter your name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#07532F]"
              />
            </div>

            <div className="mb-5">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email Address
              </label>
              <input
                required
                name="from_email"
                value={formData.from_email}
                onChange={handleChange}
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#07532F]"
              />
            </div>

            <div className="mb-5">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Subject
              </label>
              <input
                required
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                type="text"
                placeholder="Message subject"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#07532F]"
              />
            </div>

            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Message
              </label>
              <textarea
                required
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder="Write your message..."
                className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#07532F]"
              />
            </div>

            {status && (
              <div
                className={`mb-5 rounded-lg p-4 text-sm ${
                  isSuccess
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {status}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#07532F] px-6 py-3 font-semibold text-white transition hover:bg-[#064225] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
              {!isSubmitting && <Send size={18} />}
            </button>
          </form>
        </div>

        {/* Motto */}
        <div className="mt-16 rounded-2xl border border-[#E6D7B5] bg-white px-6 py-10 text-center">
          <h3 className="mb-5 text-2xl font-bold text-[#07532F]">
            OUR MOTTO
          </h3>

          <p className="mb-3 text-3xl font-bold text-[#D6A928]" dir="rtl">
            الأدب فوق العلم
          </p>

          <p className="text-lg font-bold tracking-wide text-[#07532F]">
            GOOD MANNERS BEFORE KNOWLEDGE
          </p>
        </div>

        {/* Closing Prayer */}
        <div className="mt-8 rounded-2xl bg-[#07532F] px-6 py-10 text-center text-white">
          <p className="mx-auto max-w-4xl text-sm leading-8 text-gray-100 md:text-base">
            May Allah bless this institution, its founder, teachers,
            students, parents, supporters and all those who contribute
            to the spread of beneficial knowledge. May Allah make this
            institution a source of beneficial knowledge, righteous
            generations, unity, spiritual enlightenment and continuous
            reward. Āmīn.
          </p>

          <p className="mt-6 font-bold text-[#D6A928]">
            Daud O
          </p>
        </div>

      </div>
    </section>
  );
};

export default Contact;