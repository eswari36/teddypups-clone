import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../data/puppies";

export default function FloatingWidgets() {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-[60] bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#9E4B18] via-[#E6A15C] to-[#1E7E48] transition-all duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Floating Pulsing WhatsApp Button */}
      <a
        href={getWhatsAppLink("Hi TeddyPups! I'd love to enquire about available teacup puppies.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#1E7E48] text-white font-bold px-5 py-3.5 rounded-full shadow-2xl animate-pulse-ring hover:scale-105 transition-transform"
      >
        <MessageCircle size={20} />
        <span className="hidden sm:inline text-sm">Chat with us</span>
      </a>
    </>
  );
}