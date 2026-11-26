import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Menu, X, PawPrint } from "lucide-react";
import { getWhatsAppLink } from "../data/puppies";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Puppies", path: "/puppies" },
  { name: "Happy families", path: "/happy-families" },
  { name: "FAQ", path: "/faq" },
  { name: "Visit & contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleHowItWorks = () => {
    setOpen(false);
    navigate("/");
    setTimeout(() => {
      const el = document.getElementById("how-it-works");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FFFDF5]/95 backdrop-blur-md border-b border-[#3B2314]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-[#9E4B18]/15 border-2 border-[#9E4B18] flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
            <span className="text-lg">🐾</span>
          </div>
          <span className="font-serif-display text-2xl font-black tracking-tight text-[#3B2314]">
            TeddyPups
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.slice(0, 3).map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${
                  isActive ? "text-[#9E4B18]" : "text-[#3B2314]/80 hover:text-[#9E4B18]"
                }`
              }
            >
              {({ isActive }) => (
                <span className="flex flex-col items-center">
                  {link.name}
                  {isActive && (
                    <PawPrint className="w-3 h-3 text-[#9E4B18] mt-0.5 fill-[#9E4B18]" />
                  )}
                </span>
              )}
            </NavLink>
          ))}

          <button
            onClick={handleHowItWorks}
            className="text-sm font-semibold text-[#3B2314]/80 hover:text-[#9E4B18] transition-colors cursor-pointer"
          >
            How it works
          </button>

          {navLinks.slice(3).map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${
                  isActive ? "text-[#9E4B18]" : "text-[#3B2314]/80 hover:text-[#9E4B18]"
                }`
              }
            >
              {({ isActive }) => (
                <span className="flex flex-col items-center">
                  {link.name}
                  {isActive && (
                    <PawPrint className="w-3 h-3 text-[#9E4B18] mt-0.5 fill-[#9E4B18]" />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* WhatsApp CTA */}
        <div className="hidden md:block">
          <a
            href={getWhatsAppLink("Hi TeddyPups! I would like to enquire about available teacup puppies.")}
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-[#1E7E48] text-white text-sm font-bold px-6 py-2.5 rounded-full border-b-4 border-[#134E2D] hover:bg-[#196b3d] hover:-translate-y-0.5 active:translate-y-0.5 transition-all shadow-sm"
          >
            WhatsApp us
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-[#3B2314]"
          aria-label="Toggle Menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden bg-[#FFFDF5] border-t border-[#3B2314]/10 px-6 py-4 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setOpen(false)}
              className="block py-2 text-base font-semibold text-[#3B2314] hover:text-[#9E4B18]"
            >
              {link.name}
            </NavLink>
          ))}
          <button
            onClick={handleHowItWorks}
            className="block py-2 text-base font-semibold text-[#3B2314] hover:text-[#9E4B18]"
          >
            How it works
          </button>
          <a
            href={getWhatsAppLink("Hi TeddyPups! I would like to enquire about available teacup puppies.")}
            target="_blank"
            rel="noreferrer"
            className="block text-center bg-[#1E7E48] text-white font-bold py-3 rounded-full border-b-4 border-[#134E2D]"
          >
            WhatsApp us
          </a>
        </div>
      )}
    </header>
  );
}