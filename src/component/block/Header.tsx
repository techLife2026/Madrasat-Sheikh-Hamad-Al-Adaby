
import { useEffect, useState } from "react";
import logo from "../../assets/logo.png";
import { Link, NavLink } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About us", to: "/about" },
  { label: "Program", to: "/program" },
  { label: "Contact", to: "/contact" },
  { label: "News", to: "/new" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-100 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#1B411F]/95 backdrop-blur-md shadow-[0_2px_24px_-6px_rgba(74,59,50,0.25)]"
          : "bg-[#1B411F]"
      }`}
    >
      {/* Thin accent line */}
      <div className="h-0.5 w-full bg-linear-to-r from-transparent via-[#4A3B32]/60 to-transparent" />

      {/* Main wrapper */}
      <div className="flex w-full justify-center">
        <div className="w-[90%]">

          {/* Navigation bar */}
          <div className="flex h-28 w-full items-center justify-between">

            {/* LOGO */}
            <Link
              to="/"
              className="group relative flex shrink-0 items-center"
              aria-label="MJBD Home"
            >
              <img
                src={logo}
                alt="MJBD Logo"
                className="h-24 w-24 rounded-full bg-white object-contain"
              />

              <span className="pointer-events-none absolute -bottom-1 left-0 h-0.5 w-0 bg-white transition-all duration-500 group-hover:w-full" />
            </Link>

            {/* DESKTOP NAVIGATION */}
            <nav className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `group relative px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-300 lg:px-4 ${
                      isActive
                        ? "text-white"
                        : "text-white hover:text-[grey]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="relative z-10">{link.label}</span>

                      <span
                        className={`pointer-events-none absolute bottom-1 left-1/2 h-0.5 -translate-x-1/2 bg-white transition-all duration-300 ${
                          isActive
                            ? "w-4/5"
                            : "w-0 group-hover:w-4/5"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* DESKTOP ENROL BUTTON */}
            <div className="hidden md:flex">
              <Link
                to="/enrol"
                className="group relative overflow-hidden rounded-full border border-[#24532F]/40 bg-white px-5 py-2.5 text-sm font-semibold tracking-wide text-[green] transition-all duration-300 hover:border-white hover:text-white"
              >
                <span className="relative z-10">Enrol Now</span>
                <span className="absolute inset-0 -translate-x-full bg-[#24532F] transition-transform duration-300 group-hover:translate-x-0" />
              </Link>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="relative flex h-10 w-10 items-center justify-center rounded-md text-white transition-colors hover:text-white/70 md:hidden"
            >
              <span className="sr-only">Toggle menu</span>

              <div className="flex h-5 w-6 flex-col justify-between">
                <span className={`h-0.5 w-full bg-current transition-all duration-300 ${
                  menuOpen ? "translate-y-2.25 rotate-45" : ""
                }`} />

                <span className={`h-0.5 w-full bg-current transition-all duration-300 ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`} />

                <span className={`h-0.5 w-full bg-current transition-all duration-300 ${
                  menuOpen ? "-translate-y-2.25 -rotate-45" : ""
                }`} />
              </div>
            </button>

          </div>
        </div>
      </div>

      {/* MOBILE MENU PANEL */}
      <div
        className={`overflow-hidden bg-white transition-[max-height,opacity] duration-500 ease-in-out md:hidden ${
          menuOpen ? "max-h-125 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex w-full justify-center">
          <nav className="flex w-[90%] flex-col gap-1 border-t border-[#4A3B32]/15 py-4">
            {NAV_LINKS.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                style={{
                  transitionDelay: `${menuOpen ? index * 60 : 0}ms`,
                }}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-base font-medium transition-all duration-300 ${
                    menuOpen
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-2 opacity-0"
                  } ${
                    isActive
                      ? "bg-[#1B411F] text-white"
                      : "text-[#1B411F]/70 hover:bg-[#1B411F] hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <Link
              to="/enrol"
              onClick={() => setMenuOpen(false)}
              style={{
                transitionDelay: `${menuOpen ? NAV_LINKS.length * 60 : 0}ms`,
              }}
              className={`mt-2 rounded-full border border-[#1B411F]/40 px-5 py-3 text-center text-sm font-semibold tracking-wide text-[#1B411F] transition-all duration-300 hover:bg-[#1B411F] hover:text-[#E5DFD5] ${
                menuOpen
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-2 opacity-0"
              }`}
            >
              Enrol Now
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
