import { happyFamiliesData } from "../data/puppies";

export default function HappyFamilies() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-14 animate-fade-up">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <p className="font-hand text-2xl text-[#9E4B18]">loved across the UAE</p>
        <h1 className="font-serif-display text-5xl font-black text-[#3B2314] mb-4">
          Happy families & puppies
        </h1>
        <p className="text-[#3B2314]/75">
          We are truly honored to see our puppies become cherished members of loving families.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {happyFamiliesData.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl border-2 border-[#3B2314]/15 overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
          >
            <img src={item.image} alt={item.caption} className="w-full h-64 object-cover" />
            <div className="p-5 text-center">
              <h2 className="font-serif-display text-lg font-bold text-[#3B2314]">{item.caption}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}