import { useState, useEffect } from "react";
import { X, MessageCircle, Heart, Search, Video } from "lucide-react";
import { puppiesData, getWhatsAppLink } from "../data/puppies";

const breeds = ["All", "Maltipoo", "Poodle", "Pomeranian", "Cavapoo", "Shih Tzu"];

export default function Puppies() {
  const [selectedBreed, setSelectedBreed] = useState("All");
  const [originFilter, setOriginFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [activePuppy, setActivePuppy] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("teddypups_favs");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("teddypups_favs", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFav = (e, id) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filtered = puppiesData.filter((p) => {
    const matchesBreed = selectedBreed === "All" || p.breed === selectedBreed;
    const matchesOrigin = originFilter === "All" || p.origin === originFilter;
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.breed.toLowerCase().includes(search.toLowerCase());
    return matchesBreed && matchesOrigin && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-14">
      <div className="text-center mb-10 animate-fade-up">
        <p className="font-hand text-2xl text-[#9E4B18]">real puppies, real photos</p>
        <h1 className="font-serif-display text-5xl font-black text-[#3B2314] mb-4">
          Available Puppies ({filtered.length})
        </h1>

        {/* Search Bar */}
        <div className="max-w-md mx-auto relative mt-6">
          <Search className="absolute left-4 top-3.5 text-[#3B2314]/50" size={18} />
          <input
            type="text"
            placeholder="Search by name or breed (e.g. Max, Maltipoo)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-full bg-white border-2 border-[#3B2314]/20 focus:outline-none focus:border-[#9E4B18]"
          />
        </div>

        {/* Origin Filter */}
        <div className="inline-flex flex-wrap justify-center bg-[#F5EFE1] p-1.5 rounded-full border border-[#3B2314]/15 mt-5 gap-1">
          {["All", "Dubai Showroom", "Imported from Korea"].map((tab) => (
            <button
              key={tab}
              onClick={() => setOriginFilter(tab)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                originFilter === tab
                  ? "bg-[#9E4B18] text-white shadow"
                  : "text-[#3B2314]/75 hover:text-[#3B2314]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Breed Pills */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-10">
        {breeds.map((breed) => (
          <button
            key={breed}
            onClick={() => setSelectedBreed(breed)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
              selectedBreed === breed
                ? "bg-[#3B2314] text-white border-[#3B2314]"
                : "bg-white text-[#3B2314] border-[#3B2314]/20 hover:border-[#9E4B18]"
            }`}
          >
            {breed}
          </button>
        ))}
      </div>

      {/* Puppy Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((pup) => {
          const isFav = favorites.includes(pup.id);
          return (
            <div
              key={pup.id}
              onClick={() => setActivePuppy(pup)}
              className="group cursor-pointer bg-white rounded-3xl border-2 border-[#3B2314]/15 overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <div className="h-64 overflow-hidden relative">
                <img
                  src={pup.image}
                  alt={pup.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  onClick={(e) => toggleFav(e, pup.id)}
                  aria-label="Favorite puppy"
                  className="absolute top-4 right-4 bg-white/95 p-2 rounded-full shadow hover:scale-110 transition-transform cursor-pointer"
                >
                  <Heart
                    size={18}
                    className={isFav ? "fill-red-500 text-red-500" : "text-[#3B2314]"}
                  />
                </button>
                <span className="absolute top-4 left-4 bg-[#FFFDF5]/95 text-[#3B2314] text-xs font-bold px-3 py-1 rounded-full">
                  {pup.origin}
                </span>
                {pup.hasVideo && (
                  <span className="absolute bottom-3 left-4 bg-[#3B2314]/85 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                    <Video size={12} /> With video
                  </span>
                )}
              </div>
              <div className="p-6">
                <h2 className="font-serif-display text-2xl font-black">{pup.name}</h2>
                <p className="text-sm text-[#3B2314]/75 mt-1 mb-4">
                  {pup.breed} • {pup.gender} • {pup.age}
                </p>
                <button className="w-full py-2.5 rounded-full bg-[#F5EFE1] text-[#3B2314] font-bold text-sm group-hover:bg-[#9E4B18] group-hover:text-white transition-colors">
                  View Profile
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {activePuppy && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePuppy(null)}
        >
          <div
            className="bg-[#FFFDF5] rounded-3xl max-w-lg w-full overflow-hidden border-2 border-[#3B2314] shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64">
              <img src={activePuppy.image} alt={activePuppy.name} className="w-full h-full object-cover" />
              <button
                onClick={() => setActivePuppy(null)}
                className="absolute top-4 right-4 bg-white/90 p-2 rounded-full text-[#3B2314] cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-7">
              <span className="text-xs font-bold bg-[#1E7E48]/15 text-[#1E7E48] px-3 py-1 rounded-full">
                {activePuppy.origin}
              </span>
              <h3 className="font-serif-display text-3xl font-black mt-2 mb-1">{activePuppy.name}</h3>
              <p className="text-sm font-semibold text-[#9E4B18] mb-4">
                {activePuppy.breed} • {activePuppy.gender} • {activePuppy.age}
              </p>
              <p className="text-sm text-[#3B2314]/80 leading-relaxed mb-6">{activePuppy.description}</p>
              <a
                href={getWhatsAppLink(`Hi TeddyPups! I'd like photos/video of ${activePuppy.name} (${activePuppy.breed}, ${activePuppy.age}).`)}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#1E7E48] text-white font-bold py-3.5 rounded-full border-b-4 border-[#134E2D] hover:brightness-110 transition-all"
              >
                <MessageCircle size={18} /> Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}