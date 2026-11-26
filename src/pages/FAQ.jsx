import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqData } from "../data/puppies";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="max-w-3xl mx-auto px-4 py-14 animate-fade-up">
      <div className="text-center mb-12">
        <p className="font-hand text-2xl text-[#9E4B18]">got questions?</p>
        <h1 className="font-serif-display text-5xl font-black text-[#3B2314]">
          Questions & Answers
        </h1>
      </div>

      <div className="space-y-4">
        {faqData.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border-2 border-[#3B2314]/15 overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-[#3B2314] cursor-pointer hover:bg-[#F5EFE1]/50"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-[#9E4B18]" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-sm text-[#3B2314]/80 leading-relaxed border-t border-[#3B2314]/10 pt-4">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}