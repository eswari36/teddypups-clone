const items = [
  "🐾 100% Vet-Checked & Vaccinated",
  "✈️ Korea to Dubai Safe Import",
  "🏡 Downtown Dubai Boutique Showroom",
  "💛 24/7 Lifetime Concierge Support",
  "🧸 Exclusive Teacup & Designer Breeds",
  "📜 Official Health Passport Included",
];

export default function MarqueeStrip() {
  return (
    <div className="bg-[#3B2314] text-[#FFFDF5] py-3.5 overflow-hidden border-y border-[#9E4B18]/40">
      <div className="animate-marquee flex gap-10 whitespace-nowrap">
        {[...items, ...items].map((text, idx) => (
          <span
            key={idx}
            className="text-xs sm:text-sm font-bold tracking-wide text-[#FCE7B2]"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}