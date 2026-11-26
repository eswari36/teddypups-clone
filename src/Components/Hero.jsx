import { Link } from "react-router-dom";
import { getWhatsAppLink } from "../data/puppies";
import TeddyMascot from "./TeddyMascot.jsx";

const leftPuppies = [
  "https://images.unsplash.com/photo-1591160690555-5debfba289f0?w=400&q=80",
  "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?w=400&q=80",
  "https://images.unsplash.com/photo-1591946614720-90a587da4a36?w=400&q=80",
];

const rightPuppies = [
  "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80",
  "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80",
  "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80",
];

export default function Hero() {
  return (
    <section className="pt-10 md:pt-14 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 text-center animate-fade-up">
        <p className="font-hand text-2xl md:text-3xl text-[#9E4B18] inline-block border-b-2 border-[#9E4B18]/40 pb-0.5 mb-4">
          every puppy is family
        </p>

        <h1 className="font-serif-display text-5xl sm:text-6xl md:text-7xl font-black text-[#3B2314] leading-[1.05] tracking-tight mb-6">
          Premium teacup <br className="hidden sm:block" /> puppies in Dubai
        </h1>

        <p className="text-base md:text-lg text-[#3B2314]/80 max-w-xl mx-auto mb-8 leading-relaxed">
          Meet your new best friend in our Dubai showroom, or order a rare
          miniature breed from trusted breeders worldwide.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            to="/puppies"
            className="w-full sm:w-auto bg-[#9E4B18] text-white font-bold px-8 py-3.5 rounded-full border-b-4 border-[#3B2314] hover:bg-[#873e12] hover:-translate-y-0.5 active:translate-y-0.5 transition-all shadow-md"
          >
            View available puppies
          </Link>
          <a
            href={getWhatsAppLink("Hi! I'm interested in learning more about TeddyPups.")}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto bg-[#FFFDF5] text-[#3B2314] font-bold px-8 py-3.5 rounded-full border-2 border-[#3B2314] hover:bg-[#F5EFE1] hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </div>

      {/* Arches + Peeking Center Mascot */}
      <div className="max-w-7xl mx-auto px-4 relative z-10 -mb-6">
        <div className="grid grid-cols-3 md:grid-cols-7 gap-3 md:gap-4 items-end">
          {leftPuppies.map((src, idx) => (
            <Link
              to="/puppies"
              key={`l-${idx}`}
              className={`group overflow-hidden rounded-t-full border-2 border-b-0 border-[#3B2314] bg-[#F5EFE1] transition-all duration-300 hover:-translate-y-2 ${
                idx === 1 ? "h-48 md:h-56" : "h-36 md:h-44"
              }`}
            >
              <img
                src={src}
                alt={`Teacup puppy ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </Link>
          ))}

          {/* Center Mascot Peeking Directly Over the Scalloped Edge */}
          <Link
            to="/puppies"
            className="hidden md:flex flex-col items-center justify-end pb-2 hover:-translate-y-2 transition-transform duration-300"
          >
            <TeddyMascot className="w-40 h-40 animate-float drop-shadow-md" />
          </Link>

          {rightPuppies.map((src, idx) => (
            <Link
              to="/puppies"
              key={`r-${idx}`}
              className={`hidden md:block group overflow-hidden rounded-t-full border-2 border-b-0 border-[#3B2314] bg-[#F5EFE1] transition-all duration-300 hover:-translate-y-2 ${
                idx === 1 ? "h-48 md:h-56" : "h-36 md:h-44"
              }`}
            >
              <img
                src={src}
                alt={`Teacup puppy ${idx + 4}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </Link>
          ))}
        </div>
      </div>

      {/* Scalloped Cloud Border + Quilted Strip */}
      <div className="relative z-20">
        <svg
          viewBox="0 0 1200 40"
          preserveAspectRatio="none"
          className="w-full h-7 md:h-9 block"
        >
          <path
            d="M0,40 L0,20 Q30,0 60,20 T120,20 T180,20 T240,20 T300,20 T360,20 T420,20 T480,20 T540,20 T600,20 T660,20 T720,20 T780,20 T840,20 T900,20 T960,20 T1020,20 T1080,20 T1140,20 T1200,20 L1200,40 Z"
            fill="#F5EFE1"
            stroke="#3B2314"
            strokeWidth="3"
          />
        </svg>
        <div className="h-12 quilted-bg -mt-1 border-b-2 border-[#3B2314]/20" />
      </div>
    </section>
  );
}