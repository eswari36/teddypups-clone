import { Link } from "react-router-dom";
import { getWhatsAppLink } from "../data/puppies";
import TeddyMascot from "./TeddyMascot.jsx";

export default function Footer() {
  return (
    <div className="mt-20">
      {/* Cute Peekaboo Puppy Above Footer */}
      <div className="flex flex-col items-center -mb-7 relative z-10">
        <span className="font-hand text-2xl text-[#9E4B18] mb-1">peekaboo!</span>
        <TeddyMascot className="w-28 h-28 hover:-translate-y-2 transition-transform duration-300" />
      </div>

      <footer className="bg-[#3B2314] text-[#FFFDF5] pt-14">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="font-hand text-2xl text-amber-300 mb-1">Home, at last.</p>
            <h3 className="font-serif-display text-2xl font-black mb-3">🐾 TeddyPups U.A.E.</h3>
            <p className="text-sm text-[#FFFDF5]/75 leading-relaxed">
              TeddyPups U.A.E. is a Dubai-based brand specializing in miniature puppies, offering premium services and worldwide shipping.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-[#F5EFE1]/60 mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/puppies" className="hover:text-amber-300 transition-colors">Available puppies</Link></li>
              <li><Link to="/happy-families" className="hover:text-amber-300 transition-colors">Happy families</Link></li>
              <li><Link to="/#how-it-works" className="hover:text-amber-300 transition-colors">How it works</Link></li>
              <li><Link to="/faq" className="hover:text-amber-300 transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-amber-300 transition-colors">Visit & contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-[#F5EFE1]/60 mb-4">
              Say hello
            </h4>
            <ul className="space-y-2 text-sm text-[#FFFDF5]/80 mb-5">
              <li>Downtown Dubai, United Arab Emirates</li>
              <li>info@instabizweb.com</li>
              <li className="flex gap-4 pt-1 font-semibold text-amber-300">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:underline">Instagram</a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="hover:underline">TikTok</a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:underline">Facebook</a>
              </li>
            </ul>
            <a
              href={getWhatsAppLink("Hi TeddyPups! I'd like to enquire about your puppies.")}
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-[#1E7E48] text-white text-sm font-bold px-5 py-2.5 rounded-full hover:brightness-110 transition-all"
            >
              WhatsApp us
            </a>
          </div>
        </div>
        <div className="border-t border-[#FFFDF5]/10 text-center py-5 text-xs text-[#FFFDF5]/60">
          © 2026 TeddyPups U.A.E.
        </div>
      </footer>
    </div>
  );
}