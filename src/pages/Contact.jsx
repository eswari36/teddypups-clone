import { useState } from "react";
import { MapPin, Clock, CheckCircle2, Send } from "lucide-react";
import { getWhatsAppLink } from "../data/puppies";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", breed: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `Hi TeddyPups! New Showroom Visit / Enquiry:
Name: ${form.name}
Phone: ${form.phone}
Preferred Breed: ${form.breed || "Not specified"}
Message: ${form.message || "Would like to book a visit"}`;

    window.open(getWhatsAppLink(whatsappMessage), "_blank");
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-14 animate-fade-up">
      <div className="text-center mb-12">
        <p className="font-hand text-2xl text-[#9E4B18]">come say hello</p>
        <h1 className="font-serif-display text-5xl font-black text-[#3B2314]">
          Visit & Contact
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Showroom Info */}
        <div className="bg-[#F5EFE1] p-8 rounded-3xl border-2 border-[#3B2314]/15 space-y-6">
          <h2 className="font-serif-display text-2xl font-black">Downtown Dubai Showroom</h2>
          <p className="text-sm text-[#3B2314]/80 leading-relaxed">
            Book a private visit to meet our available teacup puppies in a clean, calm, family-friendly environment.
          </p>
          <div className="flex items-start gap-3">
            <MapPin className="text-[#9E4B18] shrink-0 mt-0.5" />
            <p className="text-sm font-semibold">Boulevard Plaza, Downtown Dubai, United Arab Emirates</p>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="text-[#9E4B18] shrink-0 mt-0.5" />
            <p className="text-sm font-semibold">Open Daily: 10:00 AM – 8:00 PM (By Appointment)</p>
          </div>
        </div>

        {/* Working Form */}
        <div className="bg-white p-8 rounded-3xl border-2 border-[#3B2314]/15">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <CheckCircle2 className="w-14 h-14 text-[#1E7E48] mx-auto" />
              <h3 className="font-serif-display text-2xl font-black">Enquiry Sent to WhatsApp!</h3>
              <div className="bg-[#F5EFE1] p-4 rounded-2xl text-left text-sm space-y-1 text-[#3B2314]">
                <p><strong>Name:</strong> {form.name}</p>
                <p><strong>Phone:</strong> {form.phone}</p>
                {form.breed && <p><strong>Breed:</strong> {form.breed}</p>}
                {form.message && <p><strong>Message:</strong> {form.message}</p>}
              </div>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: "", phone: "", breed: "", message: "" });
                }}
                className="text-sm font-bold text-[#9E4B18] underline cursor-pointer"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                required
                type="text"
                placeholder="Your Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-[#3B2314]/20 focus:outline-none focus:border-[#9E4B18]"
              />
              <input
                required
                type="tel"
                placeholder="WhatsApp Number (e.g. +971 50 ...)"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-[#3B2314]/20 focus:outline-none focus:border-[#9E4B18]"
              />
              <input
                type="text"
                placeholder="Preferred Breed (e.g. Teacup Maltipoo)"
                value={form.breed}
                onChange={(e) => setForm({ ...form, breed: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-[#3B2314]/20 focus:outline-none focus:border-[#9E4B18]"
              />
              <textarea
                rows="3"
                placeholder="Tell us when you'd like to visit..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-[#3B2314]/20 focus:outline-none focus:border-[#9E4B18]"
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#9E4B18] text-white font-bold py-3.5 rounded-full border-b-4 border-[#3B2314] hover:bg-[#873e12] transition-all cursor-pointer"
              >
                <Send size={16} /> Book Visit / Send Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}