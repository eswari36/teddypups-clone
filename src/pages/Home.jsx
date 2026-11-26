
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Video,
  Plane,
  Store,
  ShieldCheck,
  Headphones,
  Globe,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import Hero from "../Components/Hero.jsx";
import {
  puppiesData,
  happyFamiliesData,
  faqData,
  getWhatsAppLink,
} from "../data/puppies";

const journeyBreeds = ["Maltipoo", "Pomeranian", "Poodle", "Cavapoo", "Shih Tzu"];

export default function Home() {
  const [selectedChatBreed, setSelectedChatBreed] = useState("Maltipoo");
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main>
      <Hero /> 

      {/* 1. MEET THE PUPS */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="font-hand text-2xl text-[#9E4B18]">looking for their families right now</p>
            <h2 className="font-serif-display text-4xl md:text-5xl font-black text-[#3B2314]">
              Meet the pups
            </h2>
            <p className="text-[#3B2314]/75 mt-2">
              Real puppies, real photos, looking for their families right now.
            </p>
          </div>
          <Link
            to="/puppies"
            className="inline-flex items-center gap-2 font-bold text-[#9E4B18] hover:gap-3 transition-all"
          >
            See all available puppies <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {puppiesData.slice(0, 6).map((pup) => (
            <Link
              to="/puppies"
              key={pup.id}
              className="group bg-white rounded-3xl border-2 border-[#3B2314]/15 overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <div className="h-64 overflow-hidden relative">
                <img
                  src={pup.image}
                  alt={pup.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-[#1E7E48] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                  {pup.status}
                </span>
                {pup.hasVideo && (
                  <span className="absolute top-4 right-4 bg-[#3B2314]/90 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                    <Video size={13} /> Video
                  </span>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-serif-display text-2xl font-black text-[#3B2314]">
                  {pup.name}
                </h3>
                <p className="text-sm text-[#3B2314]/75 mt-1">
                  {pup.breed}, {pup.gender.toLowerCase()}, {pup.age}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/puppies"
            className="inline-block bg-[#9E4B18] text-white font-bold px-8 py-3.5 rounded-full border-b-4 border-[#3B2314] hover:bg-[#873e12] hover:-translate-y-0.5 transition-all"
          >
            Meet them all ({puppiesData.length} puppies)
          </Link>
        </div>
      </section>

      {/* 2. TWO WAYS TO MEET YOUR PUPPY */}
      <section className="bg-[#F5EFE1] py-20 border-y border-[#3B2314]/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="font-hand text-2xl text-[#9E4B18]">puppies in Dubai or worldwide</p>
            <h2 className="font-serif-display text-4xl md:text-5xl font-black text-[#3B2314]">
              Two ways to meet your puppy
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Local Showroom */}
            <div className="bg-[#FFFDF5] p-9 rounded-3xl border-2 border-[#3B2314]/15 hover:-translate-y-1.5 hover:border-[#9E4B18] transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#9E4B18]/15 text-[#9E4B18] flex items-center justify-center mb-5">
                  <Store size={26} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#9E4B18]">Puppies in Dubai</p>
                <h3 className="font-serif-display text-3xl font-black mt-1 mb-3">In our showroom</h3>
                <p className="text-[#3B2314]/80 leading-relaxed mb-6">
                  See them, love them, take them home. Come meet our locally available puppies before you decide.
                </p>
              </div>
              <Link
                to="/puppies"
                className="inline-flex items-center gap-2 font-bold text-[#9E4B18] hover:gap-3 transition-all"
              >
                Meet local puppies <ArrowRight size={18} />
              </Link>
            </div>

            {/* Imported from Korea */}
            <div className="bg-[#FFFDF5] p-9 rounded-3xl border-2 border-[#3B2314]/15 hover:-translate-y-1.5 hover:border-[#9E4B18] transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#1E7E48]/15 text-[#1E7E48] flex items-center justify-center">
                    <Plane size={26} />
                  </div>
                  <span className="text-xs font-bold bg-[#3B2314] text-white px-3 py-1 rounded-full">
                    Korea ✈️ Dubai
                  </span>
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#1E7E48]">Imported for you</p>
                <h3 className="font-serif-display text-3xl font-black mt-1 mb-3">
                  Exclusive Korean teacup puppies, delivered
                </h3>
                <p className="text-[#3B2314]/80 leading-relaxed mb-6">
                  Order from the world's most reputable breeders and let us handle the import safely from start to finish.
                </p>
              </div>
              <Link
                to="/puppies"
                className="inline-flex items-center gap-2 font-bold text-[#1E7E48] hover:gap-3 transition-all"
              >
                See imported puppies <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. YOUR PUPPY JOURNEY + INTERACTIVE WHATSAPP CHAT */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-hand text-2xl text-[#9E4B18]">how it works</p>
          <h2 className="font-serif-display text-4xl md:text-5xl font-black text-[#3B2314]">
            Your puppy journey
          </h2>
          <p className="text-[#3B2314]/75 mt-3">
            A premium, step-by-step concierge experience. We make adoption simple, secure, and purely joyful.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* 3 Steps */}
          <div className="space-y-5">
            {[
              {
                num: "1",
                title: "Choose your breed",
                desc: "Select your preferred breed or tell us what you're looking for. We'll guide you based on availability and your lifestyle.",
              },
              {
                num: "2",
                title: "Get photos & details",
                desc: "Our team will share real photos, health details, and all necessary information directly on WhatsApp.",
              },
              {
                num: "3",
                title: "Secure & safe delivery",
                desc: "Once confirmed, we handle everything professionally and ensure your puppy reaches you safely and stress-free.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="flex gap-5 bg-white p-6 rounded-3xl border-2 border-[#3B2314]/10 hover:border-[#9E4B18] transition-all"
              >
                <div className="w-11 h-11 shrink-0 rounded-full bg-[#9E4B18] text-white font-serif-display font-black text-lg flex items-center justify-center">
                  {step.num}
                </div>
                <div>
                  <h3 className="font-serif-display text-xl font-bold mb-1">{step.title}</h3>
                  <p className="text-sm text-[#3B2314]/75 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive WhatsApp Preview Card */}
          <div className="bg-[#ECE5DD] rounded-3xl border-2 border-[#3B2314] overflow-hidden shadow-xl">
            <div className="bg-[#075E54] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-lg">
                  🐾
                </div>
                <div>
                  <p className="font-bold text-sm">TeddyPups U.A.E.</p>
                  <p className="text-xs text-emerald-200">● online</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="bg-[#DCF8C6] text-[#3B2314] text-sm p-3.5 rounded-2xl rounded-tr-none ml-auto max-w-[85%] shadow-sm">
                Hi TeddyPups! I'd love to know more about your <strong>{selectedChatBreed}</strong> puppies.
              </div>
              <div className="bg-white text-[#3B2314] text-sm p-3.5 rounded-2xl rounded-tl-none max-w-[90%] shadow-sm">
                Select your preferred breed below and our team will share real photos, videos & health details right away!
              </div>

              {/* Clickable Breed Chips */}
              <div className="flex flex-wrap gap-2 pt-2">
                {journeyBreeds.map((breed) => (
                  <button
                    key={breed}
                    onClick={() => setSelectedChatBreed(breed)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      selectedChatBreed === breed
                        ? "bg-[#1E7E48] text-white shadow"
                        : "bg-white text-[#3B2314] hover:bg-[#F5EFE1]"
                    }`}
                  >
                    {breed}
                  </button>
                ))}
              </div>

              <a
                href={getWhatsAppLink(`Hi TeddyPups! I'd love to know more about your ${selectedChatBreed} puppies.`)}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#1E7E48] text-white font-bold py-3.5 rounded-full border-b-4 border-[#134E2D] hover:brightness-110 transition-all mt-3"
              >
                <MessageCircle size={18} /> Say hello on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY FAMILIES TRUST TEDDYPUPS */}
      <section className="bg-[#3B2314] text-[#FFFDF5] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="font-hand text-2xl text-amber-300">puppy passport</span>
            <h2 className="font-serif-display text-4xl md:text-5xl font-black mt-1">
              Why families trust TeddyPups
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Vet-checked & healthy",
                desc: "Every puppy comes vaccinated, dewormed, and with a verified health certificate.",
              },
              {
                icon: Plane,
                title: "Korea to Dubai, safely",
                desc: "Trusted breeders, safe travel, and premium care from start to finish.",
              },
              {
                icon: Headphones,
                title: "Support 24/7",
                desc: "Always here to help, from choosing your puppy to post-delivery support.",
              },
              {
                icon: Globe,
                title: "Trusted worldwide",
                desc: "Puppies delivered to loving homes all around the world.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[#FFFDF5]/10 p-7 rounded-3xl border border-[#FFFDF5]/15 hover:bg-[#FFFDF5]/15 transition-all"
              >
                <item.icon className="w-9 h-9 text-amber-300 mb-4" />
                <h3 className="font-serif-display text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-[#FFFDF5]/75 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HAPPY FAMILIES & PUPPIES */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="font-hand text-2xl text-[#9E4B18]">cherished moments</p>
          <h2 className="font-serif-display text-4xl md:text-5xl font-black text-[#3B2314] mb-4">
            Happy families & puppies
          </h2>
          <p className="text-[#3B2314]/80 italic text-base md:text-lg bg-[#F5EFE1] p-6 rounded-3xl border border-[#3B2314]/15">
            “TeddyPups truly made our dream a reality. They supported us at every step of the import journey. Our Maltipoo arrived healthy, cheerful, and absolutely perfect. Having 24/7 support throughout the process gave us complete peace of mind.”
            <span className="block not-italic font-bold text-[#9E4B18] mt-3 text-sm">
              — Sarah M., Dubai, UAE
            </span>
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {happyFamiliesData.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-3xl border-2 border-[#3B2314]/15 overflow-hidden hover:-translate-y-1.5 transition-all"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="p-4 text-center text-sm font-bold text-[#3B2314]">{item.caption}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/happy-families"
            className="inline-flex items-center gap-2 font-bold text-[#9E4B18] hover:gap-3 transition-all"
          >
            See every happy family <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* 6. QUESTIONS, ANSWERED */}
      <section className="max-w-3xl mx-auto px-4 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="font-hand text-2xl text-[#9E4B18]">quick answers</p>
            <h2 className="font-serif-display text-4xl font-black text-[#3B2314]">
              Questions, answered
            </h2>
          </div>
          <Link to="/faq" className="text-sm font-bold text-[#9E4B18] hover:underline">
            Read all questions
          </Link>
        </div>

        <div className="space-y-3">
          {faqData.slice(0, 3).map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border-2 border-[#3B2314]/15 overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between font-bold text-[#3B2314] cursor-pointer"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`transition-transform duration-300 ${
                    openFaq === idx ? "rotate-180 text-[#9E4B18]" : ""
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-4 text-sm text-[#3B2314]/80 border-t border-[#3B2314]/10 pt-3">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 7. WELCOME HOME CTA BANNER */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="quilted-bg rounded-3xl border-2 border-[#3B2314] p-10 md:p-14 text-center shadow-lg">
          <p className="font-hand text-3xl text-[#9E4B18] mb-2">welcome home</p>
          <h2 className="font-serif-display text-4xl md:text-5xl font-black text-[#3B2314] mb-4">
            Ready to meet your new best friend?
          </h2>
          <p className="text-[#3B2314]/80 max-w-xl mx-auto mb-8">
            Bring home a healthy, happy teacup or designer puppy with expert guidance every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={getWhatsAppLink("Hi TeddyPups! I'm ready to meet my new best friend.")}
              target="_blank"
              rel="noreferrer"
              className="bg-[#1E7E48] text-white font-bold px-8 py-3.5 rounded-full border-b-4 border-[#134E2D] hover:brightness-110 transition-all"
            >
              Enquire on WhatsApp
            </a>
            <Link
              to="/contact"
              className="bg-[#FFFDF5] text-[#3B2314] font-bold px-8 py-3.5 rounded-full border-2 border-[#3B2314] hover:bg-[#F5EFE1] transition-all"
            >
              Visit & contact
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}