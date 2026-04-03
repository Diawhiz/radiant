import React, { useState, useEffect } from 'react';
import { ShoppingCart, CheckCircle, Star, MessageCircle, Minus, Plus, ShieldCheck, Clock, Users, ArrowRight } from 'lucide-react';

const App = () => {
  const [quantity, setQuantity] = useState(1);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 min timer
  
  const BASE_PRICE = 21000;
  const WHATSAPP_NUMBER = "2348000000000"; 

  // Discount Logic
  let discountPercent = 0;
  if (quantity >= 4) discountPercent = 15;
  else if (quantity >= 2) discountPercent = 5;

  const subtotal = BASE_PRICE * quantity;
  const discountAmount = (subtotal * discountPercent) / 100;
  const finalTotal = subtotal - discountAmount;

  // Timer Logic
  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(t => t > 0 ? t - 1 : 0), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (s) => `${Math.floor(s/60)}m ${s%60}s`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `I want to order ${quantity} bottle(s) of Radiant Stretch Mark Cream.\nTotal: ₦${finalTotal.toLocaleString()}`
  )}`;

  return (
    <div className="min-h-screen">
      {/* Dynamic Header */}
      <nav className="bg-white border-b border-rose-100 sticky top-0 z-50 py-4 px-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-black text-sage-900 tracking-tighter">RADIANT<span className="text-rose-500 font-light">SKIN</span></div>
          <div className="hidden md:flex items-center gap-2 text-rose-600 font-bold text-xs uppercase animate-pulse">
            <Clock size={14} /> Flash Sale: {formatTime(timeLeft)}
          </div>
          <a href="#order" className="bg-rose-500 text-white px-5 py-2 rounded-full text-xs font-bold hover:bg-rose-600 transition">Get 15% Off</a>
        </div>
      </nav>

      {/* Hero: The "Before & After" Power */}
      <header className="px-6 py-16 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-rose-500 font-bold text-xs mb-6 px-4 py-1.5 bg-rose-50 rounded-full">
              <Users size={14} /> Trusted by 5,000+ Nigerian Moms
            </div>
            <h1 className="text-5xl md:text-7xl font-serif text-sage-900 mb-8 leading-[1.1]">
              Wipe Away <span className="text-rose-500 italic">Old Marks</span> in 21 Days.
            </h1>
            <p className="text-zinc-500 text-lg mb-10 leading-relaxed">
              Based on the famous <b>Radiant Formula</b>. Our advanced skin-repair technology targets "white" and "red" marks caused by pregnancy, weight gain, or hormonal shifts.
            </p>
            <div className="flex gap-4">
               <a href="#order" className="flex items-center gap-3 bg-sage-900 text-white font-bold py-5 px-10 rounded-2xl hover:scale-105 transition">Buy & Save Now</a>
            </div>
          </div>

          <div className="relative group">
            {/* The main "Before & After" image location */}
            <div className="absolute top-4 left-4 bg-rose-500 text-white text-[10px] font-black px-4 py-1.5 rounded-full z-10 shadow-lg uppercase">Real Result</div>
            <img 
              src="https://scontent.fiba2-2.fna.fbcdn.net/v/t39.30808-6/657039310_122232852398254877_1440601974948240377_n.jpg?stp=dst-jpg_s640x640_tt6&_nc_cat=104&ccb=1-7&_nc_sid=7b2446&_nc_ohc=wBUj_l-BTM4Q7kNvwGfWEX6&_nc_oc=AdqfVYEQh_DdDFbLFUdrc7SoaRJnQEwxDCs-12osp29huPHjaSIPDBeiRgJqgRWLF4Q&_nc_zt=23&_nc_ht=scontent.fiba2-2.fna&_nc_gid=evW7necXFgslRdrlRxXANA&_nc_ss=7a389&oh=00_Af3Oy7mnbniEGAdKdZu7QSDsGTtUMVZnP6PC3CjrkMMmyA&oe=69D61F16" 
              className="rounded-[3rem] shadow-2xl border-8 border-white"
              alt="Stretch Mark Result"
            />
            {/* Secondary B&A Overlay */}
            <div className="absolute -bottom-10 -right-10 hidden md:block w-64 bg-white p-4 rounded-3xl shadow-2xl border border-rose-50">
               <div className="flex justify-between mb-2"><span className="text-[10px] font-bold text-zinc-400">BEFORE</span><span className="text-[10px] font-bold text-rose-500">AFTER 14 DAYS</span></div>
               <img src="https://scontent.fiba2-3.fna.fbcdn.net/v/t39.30808-6/495430842_122191268534254877_8500119183163399488_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=2a1932&_nc_ohc=4mrKRCusnuEQ7kNvwFr592O&_nc_oc=Adrj4J3r39H4j4_aaBD2hfMRzGGd2SFXsT4t92OoDgas1NRFgfq5dJU9Qsvv-Cr5CIw&_nc_zt=23&_nc_ht=scontent.fiba2-3.fna&_nc_gid=_TsO2CsVf0kXxRrdlxTeSw&_nc_ss=7a389&oh=00_Af3kg9lFoI2tU4bUEaLSWszHak08j0ILu-A2HxtChRz4ng&oe=69D62CC6" className="rounded-xl" alt="Result"/>
            </div>
          </div>
        </div>
      </header>

      {/* WHY RADIANT? (Inspired by reference content) */}
      <section className="py-24 px-6 bg-rose-50/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl md:text-5xl font-serif mb-16 text-sage-900">Why Radiant Works Better</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <Feature 
              title="Fast Absorption" 
              desc="Unlike heavy creams that stain your clothes, Radiant is a micro-oil that disappears into the skin in 60 seconds." 
            />
            <Feature 
              title="Collagen Boost" 
              desc="It uses pure Rosehip and Vitamin E to knit broken skin fibers back together, leveling out 'dented' marks." 
            />
            <Feature 
              title="Melanin-Safe" 
              desc="Designed for African skin. It clears the dark discoloration of stretch marks without altering your natural tone." 
            />
          </div>
        </div>
      </section>

      {/* ORDER SECTION (The Logic) */}
      <section id="order" className="py-32 px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-[4rem] shadow-[0_40px_100px_-20px_rgba(244,114,182,0.15)] border border-rose-100 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-12 bg-rose-500 text-white">
               <h3 className="text-3xl font-serif mb-6 italic">Secure Your Glow.</h3>
               <ul className="space-y-6 opacity-90">
                 <li className="flex items-center gap-3"><CheckCircle size={20}/> Pay on Delivery (Lagos/PH/Abuja)</li>
                 <li className="flex items-center gap-3"><CheckCircle size={20}/> 100% Organic Ingredients</li>
                 <li className="flex items-center gap-3"><CheckCircle size={20}/> No Bleaching Chemicals</li>
               </ul>
               <div className="mt-20">
                 <p className="text-xs uppercase tracking-widest font-bold mb-4 opacity-70 text-rose-100">Flash Sale Price</p>
                 <div className="text-6xl font-black animate-pulse-price">₦{finalTotal.toLocaleString()}</div>
               </div>
            </div>

            <div className="p-12">
              <p className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-8 text-center">Bundle & Save Up to 15%</p>
              
              <div className="flex items-center justify-between bg-zinc-50 p-6 rounded-3xl mb-10 border border-zinc-100">
                <span className="font-bold text-sage-900">Number of Bottles</span>
                <div className="flex items-center gap-6">
                  <button onClick={() => quantity > 1 && setQuantity(q => q - 1)} className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow hover:bg-rose-500 hover:text-white transition cursor-pointer">
                    <Minus size={20} />
                  </button>
                  <span className="text-2xl font-black w-6 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow hover:bg-rose-500 hover:text-white transition cursor-pointer">
                    <Plus size={20} />
                  </button>
                </div>
              </div>

              <a href={whatsappUrl} className="flex items-center justify-center gap-3 bg-rose-500 text-white font-bold py-6 px-10 rounded-2xl hover:bg-rose-600 transition shadow-2xl shadow-rose-200 w-full text-lg uppercase tracking-wider mb-6">
                <ShoppingCart size={24} /> Buy {quantity} Bottle{quantity > 1 ? 's' : ''}
              </a>
              <div className="flex items-center justify-center gap-2 text-zinc-400 text-xs font-bold">
                 <ShieldCheck size={14} className="text-rose-500" /> SECURED TRANSACTION
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 text-center text-zinc-300 text-[10px] tracking-[0.5em] font-bold uppercase">
        Handcrafted for Nigeria • RadiantSkin © 2026
      </footer>
    </div>
  );
};

const Feature = ({ title, desc }) => (
  <div className="p-10 rounded-[3rem] bg-white border border-rose-100 group hover:shadow-xl transition-all">
    <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center mb-8 text-rose-500 group-hover:bg-rose-500 group-hover:text-white transition duration-500">
      <Star size={24} />
    </div>
    <h4 className="text-xl font-black text-sage-900 mb-4">{title}</h4>
    <p className="text-zinc-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

export default App;