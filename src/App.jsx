import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar.jsx";
import Footer from "./Components/Footer.jsx";
import FloatingWidgets from "./Components/FloatingWidgets.jsx";
import Home from "./pages/Home.jsx";
import Puppies from "./pages/Puppies.jsx";
import HappyFamilies from "./pages/HappyFamilies.jsx";
import FAQ from "./pages/FAQ.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen flex flex-col bg-transparent text-[#3B2314] overflow-x-hidden">
        {/* Posh Animated Ambient Background Glows */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#F2C98A]/45 blur-3xl animate-drift" />
          <div className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#ECAE98]/35 blur-3xl animate-drift" />
          <div className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-[#E6C59C]/40 blur-3xl animate-drift" />
        </div>

        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/puppies" element={<Puppies />} />
            <Route path="/happy-families" element={<HappyFamilies />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        <Footer />
        <FloatingWidgets />
      </div>
    </BrowserRouter>
  );
}