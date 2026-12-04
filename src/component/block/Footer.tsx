import logo from "../../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#1B411F] px-8 py-12 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row">
        {/* Logo and Description */}
        <div className="flex-1">
          <img
            src={logo}
            alt="Madrasat Logo"
            className="mb-4 h-16 w-16 object-contain"
          />

          <p className="max-w-64 text-sm leading-7 text-gray-200">
            Knowledge with Good Manners for a Better Society.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex-1">
          <h3 className="mb-5 text-lg font-bold">Quick Links</h3>
          <ul className="space-y-3 text-sm text-gray-200">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/about">About Us</a>
            </li>
            <li>
              <a href="/program">Programmes</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </div>

        {/* Features */}
        <div className="flex-1">
          <h3 className="mb-5 text-lg font-bold">Features</h3>
          <ul className="space-y-3 text-sm text-gray-200">
            <li>Islamic Lectures</li>
            <li>Qur’anic Recitation</li>
            <li>Membership</li>
            <li>Activities</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="flex-1">
          <h3 className="mb-5 text-lg font-bold">Contact</h3>

          <ul className="space-y-4 text-sm text-gray-200">
            <li>
              <a href="tel:09158801395" className="block hover:text-[#D6A928]">
                09158801395
              </a>
              <a href="tel:08021163320" className="block hover:text-[#D6A928]">
                08021163320
              </a>
            </li>

            <li>
              <p className="mb-2 font-semibold text-white">EMAIL:</p>
              <a
                href="mailto:olarewajudaud24@gmail.com"
                className="break-all hover:text-[#D6A928]"
              >
                olarewajudaud24@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/20 pt-6">
        <p className="text-center text-xs text-gray-300">
          © 2026 Madrasat Sheikh Hamad Al-Adaby. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
