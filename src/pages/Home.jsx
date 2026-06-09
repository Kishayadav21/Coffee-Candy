import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Truck, ShieldCheck, ArrowRight, HelpCircle, ChevronDown, Coffee, Clock, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import img1 from '../assets/img1.png';
import img2 from '../assets/img2.png';
import img3 from '../assets/img3.png';
import CCAD1 from '../assets/CCAD1.png';
import CCAD5 from '../assets/CCAD5.png';

// Floating coffee bean component
const FloatingBean = ({ className, delay, yRange = [-10, 10], duration = 6 }) => (
  <motion.div
    animate={{ y: yRange, rotate: [0, 360] }}
    transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
    className={`absolute pointer-events-none opacity-40 select-none text-2xl ${className}`}
  >
    🫘
  </motion.div>
);

export default function Home() {
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();
  const { products } = useOrders();
  const flagshipProduct = products.find(p => p.id === 'prod_1') || products[0];

  // Moment Section State
  const [activeMoment, setActiveMoment] = useState('Work');
  const moments = {
    Work: {
      heading: 'Stay Sharp During Meetings',
      description: 'Ditch the leaky coffee cups. Pop a Ritz Coffee Candy to get that rich espresso-style focus boost right at your desk.',
      image: '/desk_candy.png'
    },
    Study: {
      heading: 'Ace Your Late Night Study Sessions',
      description: 'Your study buddy is here. Keep a box handy to enjoy real coffee flavor that keeps you sharp, happy, and fully focused.',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=600&auto=format&fit=crop'
    },
    Travel: {
      heading: 'The Perfect Travel Companion',
      description: 'Whether it is a road trip or a long flight, carry a pocketful of gourmet coffee flavor. Easy, clean, and delicious.',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=600&auto=format&fit=crop'
    },
    Workout: {
      heading: 'Pre-Workout Kick',
      description: 'Need a quick hit of flavor and motivation before hitting the gym? Ritz Coffee Candy gives you that sensory wake-up.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop'
    },
    Relax: {
      heading: 'Indulgent Afternoon Treats',
      description: 'Unwind after lunch. Treat yourself to the gourmet sweetness of premium roasted beans in a simple, guilt-free candy.',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop'
    }
  };

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(null);
  const faqs = [
    {
      q: 'Does it contain real coffee extracts?',
      a: 'Yes! Ritz Coffee Candy is crafted using authentic roasted coffee bean extracts, providing you with a genuine espresso-style flavor and aroma.'
    },
    {
      q: 'Are the candies individually wrapped?',
      a: 'Absolutely. Every single candy in the box is individually sealed to lock in freshness, prevent stickiness, and ensure perfect pocket-friendly hygiene.'
    },
    {
      q: 'Is it easy to carry around?',
      a: 'Yes, that is the best part! Designed to fit easily in your pocket, workspace drawers, car consoles, or bags, it lets you enjoy coffee taste anytime, anywhere.'
    },
    {
      q: 'How many candies are in a single box?',
      a: 'Each Premium Ritz Coffee Candy Box contains 40 individually wrapped gourmet candies, totaling 100g of pure coffee delight.'
    }
  ];

  const handleQuickBuy = (product) => {
    addToCart(product, 1);
    setIsCartOpen(true);
  };

  return (
    <div id="hero" className="w-full bg-[#FFFDF9]">
      {/* 1. HERO SECTION */}
      <section
        style={{
          backgroundImage: `url(${img1})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          backgroundColor: '#0F0704'
        }}
        className="relative text-white pt-32 pb-24 px-6 overflow-hidden min-h-[50vh] md:min-h-[70vh] lg:min-h-[90vh] flex items-center"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#D6B08C]/15 border border-[#D6B08C]/35 text-[#D6B08C] font-bold text-xs uppercase tracking-widest rounded-lg"
            >
              <span>☕</span> Premium Coffee Candy
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] text-white"
            >
              Coffee In <br />
              <span className="text-[#D6B08C] italic font-normal">Your Pocket.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/80 text-lg md:text-xl font-light leading-relaxed max-w-md"
            >
              Enjoy real coffee taste anytime, anywhere. Individually wrapped luxury candies crafted with real coffee extracts.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-4"
            >
              <button
                onClick={() => handleQuickBuy(flagshipProduct)}
                className="bg-[#D6B08C] hover:bg-white text-[#2B140A] px-8 py-4 rounded-lg font-bold text-base shadow-xl shadow-[#D6B08C]/10 hover:shadow-white/10 transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                BUY NOW
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>

          {/* Hero Right Content: Spacer to show background image product */}
          <div className="lg:col-span-6 hidden lg:block" />
        </div>
      </section>

      {/* 2. TRUST / STATS SECTION */}
      <section className="bg-white py-14 px-6 border-b border-[#D6B08C]/15">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Card 1 */}
          <div className="flex flex-col items-center text-center p-4 border-r border-[#D6B08C]/10 last:border-0 max-lg:border-0">
            <div className="w-12 h-12 rounded-2xl bg-[#D6B08C]/10 flex items-center justify-center text-[#2B140A] mb-3">
              <Star className="w-5 h-5 fill-current text-[#5B2E17]" />
            </div>
            <h4 className="font-serif text-2xl font-bold text-[#2B140A]">4.95/5</h4>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-1">Award Winning</p>
          </div>
          {/* Card 2 */}
          <div className="flex flex-col items-center text-center p-4 border-r border-[#D6B08C]/10 last:border-0 max-lg:border-0">
            <div className="w-12 h-12 rounded-2xl bg-[#D6B08C]/10 flex items-center justify-center text-[#2B140A] mb-3">
              <span className="text-xl">👥</span>
            </div>
            <h4 className="font-serif text-2xl font-bold text-[#2B140A]">10,000+</h4>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-1">Happy Customers</p>
          </div>
          {/* Card 3 */}
          <div className="flex flex-col items-center text-center p-4 border-r border-[#D6B08C]/10 last:border-0 max-lg:border-0">
            <div className="w-12 h-12 rounded-2xl bg-[#D6B08C]/10 flex items-center justify-center text-[#2B140A] mb-3">
              <Truck className="w-5 h-5 text-[#5B2E17]" />
            </div>
            <h4 className="font-serif text-2xl font-bold text-[#2B140A]">Fast</h4>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-1">Delivery</p>
          </div>
          {/* Card 4 */}
          <div className="flex flex-col items-center text-center p-4 last:border-0">
            <div className="w-12 h-12 rounded-2xl bg-[#D6B08C]/10 flex items-center justify-center text-[#2B140A] mb-3">
              <ShieldCheck className="w-5 h-5 text-[#5B2E17]" />
            </div>
            <h4 className="font-serif text-2xl font-bold text-[#2B140A]">Secure</h4>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-1">Payments</p>
          </div>
        </div>
      </section>

      {/* 3. MADE FOR COFFEE LOVERS (FEATURES) */}
      <section id="benefits" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="bg-[#2B140A] text-white rounded-xl p-8 md:p-16 border border-[#D6B08C]/20 shadow-2xl relative overflow-hidden">
          {/* Subtle lighting overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,176,140,0.1),transparent_50%)] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Left Image */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-[#D6B08C]/10 rounded-xl translate-x-3 translate-y-3 -z-10 border border-[#D6B08C]/25" />
              <img
                src={img2}
                alt="Enjoying Ritz Coffee Candy"
                className="w-full aspect-[4/5] object-cover rounded-xl border border-[#D6B08C]/20 shadow-lg"
              />
            </div>

            {/* Right Features */}
            <div className="lg:col-span-7 text-left space-y-8 lg:pl-6">
              <div>
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#D6B08C]">Made For Coffee Lovers</span>
                <h2 className="font-serif text-4xl md:text-5xl font-bold mt-2 text-white">Why Coffee Candy?</h2>
              </div>

              <div className="space-y-4">
                {/* Feature 1 */}
                <div className="bg-white/5 border border-white/10 p-5 rounded-lg flex gap-4 text-left hover:bg-white/10 hover:border-[#D6B08C]/35 transition-all">
                  <div className="w-10 h-10 rounded-md bg-[#D6B08C]/15 border border-[#D6B08C]/25 flex items-center justify-center text-[#D6B08C] shrink-0">
                    <Coffee className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">Rich Coffee Flavor</h4>
                    <p className="text-white/60 text-xs mt-1 leading-relaxed">Made using real roasted bean extracts for a premium, bold espresso flavor profile.</p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="bg-white/5 border border-white/10 p-5 rounded-lg flex gap-4 text-left hover:bg-white/10 hover:border-[#D6B08C]/35 transition-all">
                  <div className="w-10 h-10 rounded-md bg-[#D6B08C]/15 border border-[#D6B08C]/25 flex items-center justify-center text-[#D6B08C] shrink-0">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">Easy To Carry</h4>
                    <p className="text-white/60 text-xs mt-1 leading-relaxed">Fits perfectly in your pocket, bag, office desk drawer, or car console for instant access.</p>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="bg-white/5 border border-white/10 p-5 rounded-lg flex gap-4 text-left hover:bg-white/10 hover:border-[#D6B08C]/35 transition-all">
                  <div className="w-10 h-10 rounded-md bg-[#D6B08C]/15 border border-[#D6B08C]/25 flex items-center justify-center text-[#D6B08C] shrink-0">
                    <span className="text-lg">🍬</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">Individually Wrapped</h4>
                    <p className="text-white/60 text-xs mt-1 leading-relaxed">Each piece is individually sealed to maintain fresh aroma, hygiene, and complete ease of use.</p>
                  </div>
                </div>

                {/* Feature 4 */}
                <div className="bg-white/5 border border-white/10 p-5 rounded-lg flex gap-4 text-left hover:bg-white/10 hover:border-[#D6B08C]/35 transition-all">
                  <div className="w-10 h-10 rounded-md bg-[#D6B08C]/15 border border-[#D6B08C]/25 flex items-center justify-center text-[#D6B08C] shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">Anytime Anywhere</h4>
                    <p className="text-white/60 text-xs mt-1 leading-relaxed">Ideal pre-workout snack, late-night study booster, travel snack, or simple post-lunch refresher.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PERFECT FOR EVERY MOMENT */}
      <section className="bg-white py-24 px-6 border-y border-[#D6B08C]/15 relative">
        {/* Subtle decorative watermark */}
        <div className="absolute top-1/2 -translate-y-1/2 left-6 text-9xl opacity-3 select-none pointer-events-none text-[#2B140A]">
          ☕
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left: Text and Tags */}
          <div className="lg:col-span-6 text-left space-y-6 relative z-10">
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#5B2E17]">Perfect For</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2B140A] mt-2">Every Moment</h2>
            </div>

            {/* Moment Filter Tags */}
            <div className="flex flex-wrap gap-2.5">
              {Object.keys(moments).map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveMoment(tag)}
                  className={`px-5 py-2.5 rounded-lg text-xs font-bold transition-all border cursor-pointer ${activeMoment === tag
                    ? 'bg-[#2B140A] border-[#2B140A] text-white shadow-md'
                    : 'bg-[#FFFDF9] border-[#D6B08C]/30 text-[#2B140A] hover:bg-[#D6B08C]/10'
                    }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Dynamic Content */}
            <div className="min-h-[140px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMoment}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <h3 className="font-serif text-2xl font-bold text-[#2B140A]">
                    {moments[activeMoment].heading}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed max-w-lg">
                    {moments[activeMoment].description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="pt-6">
                <Link
                  to={`/product/${flagshipProduct.id}`}
                  className="bg-[#2B140A] hover:bg-[#5B2E17] text-white px-8 py-3.5 rounded-lg font-bold text-sm shadow-md transition-colors inline-flex items-center gap-2"
                >
                  SHOP NOW
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Moment Image */}
          <div className="lg:col-span-6 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMoment}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-[#D6B08C]/15 rounded-xl -rotate-1.5 -z-10 border border-[#D6B08C]/30" />
                <img
                  src={img3}
                  alt={activeMoment}
                  className="w-full h-auto object-contain rounded-xl shadow-xl border border-[#D6B08C]/20"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. SPECIAL OFFER */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-[#F0E5D8] to-[#E9D8C6] border border-[#D6B08C]/40 rounded-xl p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative overflow-hidden shadow-xl">
          {/* Background circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D6B08C]/10 rounded-full translate-x-20 -translate-y-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D6B08C]/10 rounded-full -translate-x-20 translate-y-20 pointer-events-none" />

          {/* Offer Details */}
          <div className="lg:col-span-7 text-left space-y-5 relative z-10">
            <span className="inline-block text-xs uppercase font-extrabold tracking-widest text-[#5B2E17] bg-[#D6B08C]/25 px-3.5 py-1 rounded-full border border-[#D6B08C]/45">
              Limited Time Special Offer
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#2B140A] leading-tight">
              Get 20% Off On Your First Box
            </h2>
            <p className="text-gray-600 text-sm max-w-md">
              Indulge in authentic gourmet coffee flavor. Grab our flagship Coffee Candy box today at an introductory special price.
            </p>

            <div className="flex items-center gap-6 pt-2">
              <div>
                <span className="text-xs text-gray-400 line-through block font-medium">MRP ₹500</span>
                <span className="font-serif text-4xl font-extrabold text-[#2B140A]">₹399</span>
              </div>
              <span className="bg-[#2B140A] text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                SAVE ₹101
              </span>
            </div>

            <div className="pt-2 flex flex-wrap gap-4 items-center text-xs text-gray-500 font-semibold">
              <span className="flex items-center gap-1">🚚 Fast Free Delivery</span>
              <span className="text-[#D6B08C]">•</span>
              <span className="flex items-center gap-1">🔒 100% Secure Checkout</span>
            </div>

            <div className="pt-4">
              <button
                onClick={() => handleQuickBuy(flagshipProduct)}
                className="bg-[#2B140A] hover:bg-[#5B2E17] text-white px-8 py-4 rounded-lg font-bold text-sm shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                ORDER NOW
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Pedestal Renders */}
          <div className="lg:col-span-5 flex justify-center items-center relative min-h-[300px]">
            <div className="relative flex justify-center items-center w-full">
              {/* Podium pedestal shapes */}
              <div className="absolute bottom-4 w-52 h-10 bg-black/10 rounded-full blur-sm" />
              <div className="absolute bottom-6 w-48 h-8 bg-white/30 backdrop-blur-sm rounded-full border border-white/20 shadow-md" />
              <div className="absolute bottom-9 w-40 h-6 bg-[#D6B08C]/50 rounded-full border border-white/30 shadow-inner" />

              <motion.img
                whileHover={{ y: -8 }}
                src={CCAD5}
                alt="Product on pedestal"
                className="relative z-10 w-72 h-auto object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-24 px-6 bg-[#FFFDF9] border-t border-[#D6B08C]/15">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          <div className="space-y-3">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#5B2E17]">Loved by</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2B140A]">Coffee Lovers</h2>
            <p className="text-gray-500 text-sm max-w-sm mx-auto">
              See why customers are making Coffee Candy their daily sweet treat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white border border-[#D6B08C]/20 p-8 rounded-xl flex flex-col justify-between shadow-sm hover:shadow-md transition-all text-left">
              <div className="space-y-4">
                <div className="flex gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-gray-700 text-sm leading-relaxed italic">
                  "I keep a box in my laptop bag all the time. The coffee flavor is incredibly rich, and it is perfect when I need a quick sweet boost during afternoon slumps."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 border-t border-gray-100 mt-6">
                <div className="w-10 h-10 rounded-lg bg-[#2B140A] flex items-center justify-center text-white text-xs font-bold font-serif uppercase">
                  AD
                </div>
                <div>
                  <h5 className="font-bold text-[#2B140A] text-sm">Anuj D.</h5>
                  <p className="text-gray-400 text-[10px] uppercase tracking-wide">Developer</p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-[#D6B08C]/20 p-8 rounded-xl flex flex-col justify-between shadow-sm hover:shadow-md transition-all text-left">
              <div className="space-y-4">
                <div className="flex gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-gray-700 text-sm leading-relaxed italic">
                  "Outstanding taste! It is very easy to carry around and does not melt or get sticky in hot weather like chocolates. Definitely ordering more soon."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 border-t border-gray-100 mt-6">
                <div className="w-10 h-10 rounded-lg bg-[#2B140A] flex items-center justify-center text-white text-xs font-bold font-serif uppercase">
                  SS
                </div>
                <div>
                  <h5 className="font-bold text-[#2B140A] text-sm">Sakshi S.</h5>
                  <p className="text-gray-400 text-[10px] uppercase tracking-wide">Designer</p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-[#D6B08C]/20 p-8 rounded-xl flex flex-col justify-between shadow-sm hover:shadow-md transition-all text-left">
              <div className="space-y-4">
                <div className="flex gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-gray-700 text-sm leading-relaxed italic">
                  "Individually wrapped packages are a game changer. I share them with my teammates in meetings, and they love it. Real robust flavor extract."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 border-t border-gray-100 mt-6">
                <div className="w-10 h-10 rounded-lg bg-[#2B140A] flex items-center justify-center text-white text-xs font-bold font-serif uppercase">
                  MP
                </div>
                <div>
                  <h5 className="font-bold text-[#2B140A] text-sm">Mitali P.</h5>
                  <p className="text-gray-400 text-[10px] uppercase tracking-wide">Business Owner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section id="faq" className="py-24 px-6 max-w-3xl mx-auto relative">
        {/* Subtle decorative heart/coffee watermark */}
        <div className="absolute bottom-6 right-6 text-9xl opacity-4 select-none pointer-events-none text-[#D6B08C]">
          ☕
        </div>

        <div className="text-center space-y-12 relative z-10">
          <div className="space-y-3">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#5B2E17]">Frequently Asked</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2B140A]">Questions</h2>
          </div>

          <div className="space-y-4 text-left">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-[#D6B08C]/10 border border-[#D6B08C]/15 rounded-lg overflow-hidden transition-all shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-6 font-semibold text-[#2B140A] text-base text-left hover:bg-[#D6B08C]/15 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#5B2E17] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-6 pt-1 text-sm text-gray-600 leading-relaxed border-t border-[#D6B08C]/10">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA SECTION */}
      <section className="py-16 px-6 max-w-7xl mx-auto pb-24">
        <div className="bg-[#2B140A] text-white border border-[#D6B08C]/25 rounded-xl p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden shadow-2xl">
          {/* Background overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(214,176,140,0.1),transparent_50%)] pointer-events-none" />

          <div className="lg:col-span-8 text-left space-y-4 relative z-10">
            <h2 className="font-serif text-3xl md:text-5xl font-bold leading-tight">
              Take your Coffee Anywhere.
            </h2>
            <p className="text-white/70 text-sm max-w-md leading-relaxed">
              Experience gourmet espresso aroma, pocket convenience, and premium clean ingredients. Get your box today.
            </p>
            <div className="pt-4">
              <button
                onClick={() => handleQuickBuy(flagshipProduct)}
                className="bg-[#D6B08C] hover:bg-white text-[#2B140A] px-8 py-4 rounded-lg font-bold text-base shadow-xl shadow-[#D6B08C]/10 hover:shadow-white/10 transition-all inline-flex items-center gap-2 cursor-pointer group"
              >
                ORDER NOW
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center items-center relative min-h-[200px]">
            {/* Podium pedestal shapes */}
            <div className="absolute bottom-2 w-40 h-8 bg-black/20 rounded-full blur-sm" />
            <div className="absolute bottom-4 w-36 h-6 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 shadow-md" />

            <motion.img
              whileHover={{ y: -8 }}
              src={CCAD1}
              alt="Pedestal Ritz Coffee Candy"
              className="relative z-10 w-56 h-auto drop-shadow-2xl"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
