import React, { useState } from 'react';
import { ShoppingCart, CheckCircle, Droplets, Sparkles, Star, MessageCircle, Minus, Plus, Heart, ShieldCheck, Zap, Microscope, Leaf } from 'lucide-react';

const App = () => {
  const [quantity, setQuantity] = useState(1);
  const BASE_PRICE = 21000;
  const WHATSAPP_NUMBER = "2348000000000"; 
  const PRODUCT_NAME = "GlowRestore Rose-Infused Botanical Oil";

  let discountPercent = 0;
  if (quantity >= 4) discountPercent = 15;
  else if (quantity >= 2) discountPercent = 5;

  const subtotal = BASE_PRICE * quantity;
  const discountAmount = (subtotal * discountPercent) / 100;
  const finalTotal = subtotal - discountAmount;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello! I'm interested in ${quantity} bottle(s) of ${PRODUCT_NAME}.\nFinal Total: ₦${finalTotal.toLocaleString()}`
  )}`;

  return (
    <div className="min-h-screen">
      {/* Top Banner */}
      <div className="bg-rose-100 text-rose-700 text-[10px] tracking-[0.2em] py-3 text-center font-bold uppercase border-b border-rose-200">
        Free Shipping on orders of 2 bottles or more! 🌸
      </div>

      {/* Hero Section */}
      <section className="px-6 py-12 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="lg:sticky lg:top-24">
          <div className="relative">
            <div className="absolute -inset-6 bg-rose-200/30 blur-3xl rounded-full -z-10 animate-pulse"></div>
            <img 
              src="https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1000&q=80" 
              alt="GlowRestore Oil" 
              className="w-full rounded-[3rem] shadow-2xl border-4 border-white transform hover:rotate-1 transition duration-500"
            />
          </div>
          <div className="mt-10 flex justify-center gap-8 text-rose-400">
             <Badge icon={<Heart size={16}/>} text="Skin Love" />
             <Badge icon={<ShieldCheck size={16}/>} text="Safe" />
             <Badge icon={<Zap size={16}/>} text="Potent" />
          </div>
        </div>

        <div>
          <h1 className="text-5xl md:text-7xl font-serif text-sage-900 mb-6 leading-tight">
            Soft Skin. <br/><span className="text-rose-500 italic font-light">Faded Marks.</span>
          </h1>
          <p className="text-zinc-500 text-lg mb-8 leading-relaxed">
            Target stretch marks where they start. Our **Rose-Infused Botanical Blend** is specifically engineered for the richness of African skin, going deep into the dermis to repair broken fibers without bleaching your natural tone.
          </p>

          {/* Pricing Card */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-rose-900/5 border border-rose-50 mb-8">
            <div className="flex justify-between items-center mb-6">
              <span className="text-3xl font-black text-sage-900">₦{finalTotal.toLocaleString()}</span>
              {discountPercent > 0 && (
                <span className="bg-rose-500 text-white text-[10px] px-3 py-1 rounded-full font-bold animate-bounce">
                  {discountPercent}% SAVED
                </span>
              )}
            </div>

            <div className="flex items-center justify-between bg-rose-50/50 p-4 rounded-2xl mb-6">
              <span className="font-bold text-xs uppercase tracking-widest text-rose-600">Quantity</span>
              <div className="flex items-center gap-6">
                <button onClick={() => quantity > 1 && setQuantity(q => q - 1)} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-rose-500 hover:bg-rose-500 hover:text-white transition cursor-pointer">
                  <Minus size={16} />
                </button>
                <b className="text-xl">{quantity}</b>
                <button onClick={() => setQuantity(q => q + 1)} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-rose-500 hover:bg-rose-500 hover:text-white transition cursor-pointer">
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <a href={whatsappUrl} className="flex items-center justify-center gap-3 bg-rose-500 text-white font-bold py-5 px-10 rounded-2xl hover:bg-rose-600 transition-all shadow-xl shadow-rose-200 w-full mb-4">
              <ShoppingCart size={20} />
              ORDER ON WHATSAPP
            </a>
          </div>
        </div>
      </section>

      {/* NEW: Explanatory Content (The Science) */}
      <section className="py-24 px-6 bg-white border-y border-rose-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl font-serif text-sage-900 mb-8">The Melanin <br/>Repair Factor</h2>
            <div className="space-y-10">
              <ExplainerBlock 
                icon={<Microscope className="text-rose-500" />}
                title="Dermal Reconstruction"
                text="Stretch marks are essentially 'scars' in the middle layer of your skin (the dermis). Our oil uses bio-available Vitamin A to signal your body to produce more collagen in those specific gaps."
              />
              <ExplainerBlock 
                icon={<Leaf className="text-rose-500" />}
                title="Cold-Pressed Potency"
                text="We don't use heat extraction. By cold-pressing our Nigerian Shea and Baobab seeds, we keep 100% of the healing nutrients alive for your skin."
              />
            </div>
          </div>

          <div className="bg-rose-50 rounded-[3rem] p-10 flex flex-col justify-center">
            <h3 className="text-2xl font-serif italic mb-8 text-rose-700 underline decoration-rose-200 underline-offset-8">What to Expect:</h3>
            <ul className="space-y-8">
              <TimelineItem day="07" text="Immediate relief from 'itchy' stretching skin. Hydration levels double." />
              <TimelineItem day="21" text="Dark or purple marks begin to fade toward your natural skin tone." />
              <TimelineItem day="30" text="Skin texture feels smoother. Deep 'indented' marks begin to level out." />
            </ul>
          </div>
        </div>
      </section>

      {/* HOW TO USE */}
      <section className="py-24 px-6 text-center bg-rose-50/20">
        <h2 className="text-3xl md:text-5xl font-serif mb-16 text-sage-900">The 2-Minute Ritual</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Step num="1" title="Damp Skin" text="Apply right after your shower. Damp skin absorbs oil 3x faster than dry skin." />
          <Step num="2" title="Massage" text="Massage in firm, circular motions for 60 seconds to boost blood circulation." />
          <Step num="3" title="Glow" text="Let it dry for one minute. Our non-greasy formula won't stain your white clothes." />
        </div>
      </section>

      <footer className="py-12 bg-sage-900 text-rose-100/50 text-center text-[10px] tracking-[0.4em] uppercase">
        © 2026 GLOWRESTORE COSMETICS • LAGOS • ABUJA • PH
      </footer>
    </div>
  );
};

// Helper Components
const Badge = ({ icon, text }) => (
  <div className="flex flex-col items-center gap-2">
    <div className="w-10 h-10 rounded-full border border-rose-100 flex items-center justify-center text-rose-500">{icon}</div>
    <span className="text-[10px] uppercase font-bold tracking-widest">{text}</span>
  </div>
);

const ExplainerBlock = ({ icon, title, text }) => (
  <div className="flex gap-6">
    <div className="mt-1">{icon}</div>
    <div>
      <h4 className="text-xl font-bold text-sage-900 mb-2">{title}</h4>
      <p className="text-zinc-500 leading-relaxed text-sm">{text}</p>
    </div>
  </div>
);

const TimelineItem = ({ day, text }) => (
  <li className="flex gap-6 items-start">
    <span className="text-3xl font-serif italic text-rose-300">Day {day}</span>
    <p className="text-sm text-zinc-600 leading-relaxed pt-2">{text}</p>
  </li>
);

const Step = ({ num, title, text }) => (
  <div className="p-10 rounded-[2.5rem] bg-white border border-rose-100 hover:shadow-2xl transition duration-500 group">
    <div className="text-5xl font-serif italic text-rose-100 group-hover:text-rose-500 transition duration-500 mb-6">{num}</div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <p className="text-zinc-500 text-sm leading-relaxed">{text}</p>
  </div>
);

export default App;