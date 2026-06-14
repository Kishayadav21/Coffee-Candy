import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Truck, ShieldCheck, ArrowRight, HelpCircle, ChevronDown, Coffee, Clock, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import img1 from '../assets/img1.jpeg';
import woman_holding_candy from '../assets/woman_holding_candy.png';
import man_holding_box from '../assets/man_holding_box.png';
import coffee_watermark from '../assets/coffee_watermark.png';
import coffee_beans_watermark from '../assets/coffee_beans_watermark.png';
import CCAD1 from '../assets/CCAD1.png';
import CCAD5 from '../assets/CCAD5.png';
import offer_bg from '../assets/offer_bg.png';
import banner_bg from '../assets/banner_bg.png';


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

// Custom SVG Icons matching design exactly
const ThumbsUpWithStarsIcon = () => (
  <svg width="85" height="85" viewBox="0 0 64 64" fill="currentColor" className="text-primary">
    {/* Left Star */}
    <path d="M17 14.5l1.1 2.2 2.4.3-1.7 1.7.4 2.4-2.2-1.1-2.2 1.1.4-2.4-1.7-1.7 2.4-.3 1.1-2.2z" />
    {/* Middle Star */}
    <path d="M32 6.5l1.4 2.8 3 .4-2.2 2.1.5 3-2.7-1.4-2.7 1.4.5-3-2.2-2.1 3-.4 1.4-2.8z" />
    {/* Right Star */}
    <path d="M47 14.5l1.1 2.2 2.4.3-1.7 1.7.4 2.4-2.2-1.1-2.2 1.1.4-2.4-1.7-1.7 2.4-.3 1.1-2.2z" />
    {/* Thumbs Up Hand */}
    <path d="M22 46h5V30h-5v16zm25-13.5c0-1.4-1.1-2.5-2.5-2.5h-7.3l1-4.8c.2-1.1-.1-2.2-.9-3-.7-.7-1.7-1.2-2.8-1.2h-.5c-.8 0-1.5.7-1.5 1.5v.8l-3.3 6.7c-.5 1-1.5 1.7-2.7 2v12c1 1 2.5 1.5 4 1.5h10.8c1.4 0 2.6-.9 2.9-2.3l2.3-9c.3-.5.5-1.1.5-1.7z" />
  </svg>
);

const HappyCustomersIcon = () => (
  <svg width="85" height="85" viewBox="0 0 64 64" fill="currentColor" className="text-primary">
    {/* Left User */}
    <circle cx="19.5" cy="25.5" r="6" />
    <path d="M19.5 34c-5.5 0-10 3-10 7v3h14v-3c0-4-4.5-7-10-7z" />
    {/* Right User */}
    <circle cx="44.5" cy="25.5" r="6" />
    <path d="M44.5 34c-5.5 0-10 3-10 7v3h14v-3c0-4-4.5-7-10-7z" />
    {/* Center User in foreground, with white border */}
    <circle cx="32" cy="20" r="7.5" stroke="white" strokeWidth="2.5" />
    <path d="M32 30.5c-6.5 0-12.5 3.5-12.5 8.5v4.5h25v-4.5c0-5-6-8.5-12.5-8.5z" stroke="white" strokeWidth="2.5" />
  </svg>
);

const FastDeliveryIcon = () => (
  <svg width="85" height="85" viewBox="0 0 64 64" fill="currentColor" className="text-primary">
    {/* Speed lines */}
    <rect x="2" y="22" width="10" height="3" rx="1.5" />
    <rect x="0" y="29" width="14" height="3" rx="1.5" />
    <rect x="4" y="36" width="8" height="3" rx="1.5" />

    {/* Scooter Body & Rider */}
    <rect x="16" y="18" width="12" height="13" rx="1.5" />
    <path d="M20 34h22v3H20z" />
    <path d="M40 34l-3.5-12H34v-2h5l3.5 12h-2.5z" />
    <circle cx="22" cy="42" r="5.5" />
    <circle cx="38" cy="42" r="5.5" />
    <circle cx="22" cy="42" r="1.5" fill="white" />
    <circle cx="38" cy="42" r="1.5" fill="white" />
    <circle cx="33" cy="15" r="3" />
    <path d="M29 34l3.5-14c.2-.7.9-1.2 1.7-1.2H36l-3.5 15.2H29z" />
    <path d="M33 24l4-3.5 1.5 1.5-4 4z" />
  </svg>
);

const SecureCheckoutIcon = () => (
  <svg width="85" height="85" viewBox="0 0 64 64" fill="currentColor" className="text-primary">
    {/* Back Card */}
    <rect x="18" y="12" width="34" height="22" rx="3" opacity="0.85" stroke="white" strokeWidth="2.5" />

    {/* Front Card */}
    <rect x="8" y="20" width="34" height="22" rx="3" stroke="white" strokeWidth="2.5" />
    <rect x="13" y="25" width="7" height="5" rx="1" fill="white" />

    {/* Shield Check */}
    <g stroke="white" strokeWidth="2.5">
      <path d="M44 28l8 3v7.5c0 5-3.5 9-8 10.5-4.5-1.5-8-5.5-8-10.5v-7.5l8-3z" />
    </g>
    <path d="M41 39.5l2 2 4.5-4.5" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Home() {
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();
  const { products } = useOrders();
  const flagshipProduct = products.find(p => p.id === 'prod_1') || products[0];


  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(null);
  const faqs = [
    {
      q: 'Does it taste like coffee?',
      a: 'Yes! Ritz Coffee Candy is crafted using authentic roasted coffee bean extracts, providing you with a genuine espresso-style flavor and aroma.'
    },
    {
      q: 'Is every candy wrapped?',
      a: 'Absolutely. Every single candy in the box is individually sealed to lock in freshness, prevent stickiness, and ensure perfect pocket-friendly hygiene.'
    },
    {
      q: 'Can I travel with it?',
      a: 'Yes, that is the best part! Designed to fit easily in your pocket, workspace drawers, car consoles, or bags, it lets you enjoy coffee taste anytime, anywhere.'
    },
    {
      q: 'How many candies included?',
      a: 'Each Premium Ritz Coffee Candy Box contains 40 individually wrapped gourmet candies, totaling 100g of pure coffee delight.'
    }
  ];

  const handleQuickBuy = (product) => {
    addToCart(product, 1);
    setIsCartOpen(true);
  };

  return (
    <div id="hero" className="w-full bg-[#FFFDF9] overflow-hidden">
      {/* 1. HERO SECTION */}
      <section
        style={{
          backgroundImage: `url(${img1})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          backgroundColor: '#0F0704'
        }}
        className="relative text-white pt-36 pb-28 px-6 overflow-hidden min-h-[60vh] md:min-h-[75vh] lg:min-h-[95vh] flex items-center"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-8 text-left lg:translate-x-2 lg:-translate-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-sans text-4xl md:text-[68px] font-black tracking-tight leading-[1.05] text-white"
            >
              Coffee In <br />
              <span className="text-accent">Your Pocket.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/95 text-sm md:text-base font-medium tracking-wide max-w-md leading-relaxed"
            >
              Enjoy, in pocket, coffee. Anytime, anywhere.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-2"
            >
              <button
                onClick={() => handleQuickBuy(flagshipProduct)}
                className="bg-accent hover:bg-white text-primary px-10 py-4.5 rounded-full font-extrabold text-[11px] tracking-widest hover:scale-[1.03] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer shadow-lg shadow-black/30"
              >
                ORDER NOW &gt;
              </button>
            </motion.div>
          </div>

          {/* Hero Right Content: Spacer to show background image product */}
          <div className="lg:col-span-6 hidden lg:block" />
        </div>
      </section>

      {/* 2. TRUST / STATS SECTION */}
      <section className="bg-white py-16 px-6 border-b border-[#D6B08C]/15">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8">
          {/* Card 1 */}
          <div className="flex flex-col items-center text-center">
            <div className="h-[90px] flex items-center justify-center mb-3">
              <ThumbsUpWithStarsIcon />
            </div>
            <h4 className="font-sans text-[36px] md:text-[44px] font-black text-primary tracking-tight leading-none">4.95/5</h4>
            <p className="text-xs md:text-sm font-semibold text-primary/80 tracking-wide mt-1.5">Loved by Customers</p>
          </div>
          {/* Card 2 */}
          <div className="flex flex-col items-center text-center">
            <div className="h-[90px] flex items-center justify-center mb-3">
              <HappyCustomersIcon />
            </div>
            <h4 className="font-sans text-[36px] md:text-[44px] font-black text-primary tracking-tight leading-none">10,000+</h4>
            <p className="text-xs md:text-sm font-semibold text-primary/80 tracking-wide mt-1.5">Happy Customers</p>
          </div>
          {/* Card 3 */}
          <div className="flex flex-col items-center text-center">
            <div className="h-[90px] flex items-center justify-center mb-3">
              <FastDeliveryIcon />
            </div>
            <h4 className="font-sans text-[36px] md:text-[44px] font-black text-primary tracking-tight leading-none">Fast</h4>
            <p className="text-xs md:text-sm font-semibold text-primary/80 tracking-wide mt-1.5">Delivery</p>
          </div>
          {/* Card 4 */}
          <div className="flex flex-col items-center text-center">
            <div className="h-[90px] flex items-center justify-center mb-3">
              <SecureCheckoutIcon />
            </div>
            <h4 className="font-sans text-[36px] md:text-[44px] font-black text-primary tracking-tight leading-none">Secure</h4>
            <p className="text-xs md:text-sm font-semibold text-primary/80 tracking-wide mt-1.5">Checkout</p>
          </div>
        </div>
      </section>

      {/* 3. MADE FOR COFFEE LOVERS (FEATURES) */}
      <section id="benefits" className="py-24 px-6 relative z-10">
        <div
          style={{
            backgroundImage: `url(${woman_holding_candy})`,
            backgroundSize: 'cover',
            backgroundPosition: 'left center',
            backgroundRepeat: 'no-repeat',
            backgroundColor: '#2B140A'
          }}
          className="max-w-7xl mx-auto text-white rounded-[32px] p-8 md:p-16 border border-[#D6B08C]/20 shadow-2xl relative overflow-hidden min-h-[500px]"
        >
          {/* Mobile dark overlay for text legibility, transparent on desktop to show original image brightness */}
          <div className="absolute inset-0 bg-black/45 lg:bg-transparent pointer-events-none z-0" />

          {/* Centered Header Row over the entire container */}
          <div className="text-center space-y-2 mb-12 relative z-10 flex flex-col items-center">
            <h3 className="font-sans text-3xl md:text-5xl lg:text-[45px] font-black text-white tracking-tight leading-tight">
              Made For <span className="text-[#D8AC80]">Coffee Lovers</span>
            </h3>
            <p className="text-white/90 text-sm md:text-base tracking-wide font-medium">
              Rich Taste. No Brewing. Just Enjoy.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Left Spacer Column (revealing background image) */}
            <div className="lg:col-span-6 hidden lg:block" />

            {/* Right Features */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-start space-y-4 w-full">
              {/* Feature 1 */}
              <div className="bg-[#D8AC80] w-full md:w-[480px] md:h-[92px] min-h-[92px] rounded-[20px] p-4 md:py-3 md:px-5 flex items-center gap-4 text-left">
                <div className="shrink-0 w-12 h-12 flex items-center justify-center text-primary">
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                    {/* Top-right bean in background */}
                    <g transform="translate(15.5, 8.5) rotate(35)">
                      <ellipse cx="0" cy="0" rx="3.5" ry="5.5" />
                      <path d="M0 -4 C-1.2 -1.5 1.2 1.5 0 4" stroke="#D8AC80" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                    </g>
                    {/* Bottom-left bean in foreground with separation stroke */}
                    <g transform="translate(8.5, 13.5) rotate(-30)">
                      <ellipse cx="0" cy="0" rx="3.5" ry="5.5" stroke="#D8AC80" strokeWidth="1.5" />
                      <path d="M0 -4 C-1.2 -1.5 1.2 1.5 0 4" stroke="#D8AC80" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                    </g>
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm md:text-base tracking-tight">Rich Coffee Flavor</h4>
                  <p className="text-primary/90 text-[11px] md:text-xs font-medium mt-0.5 leading-snug">Enjoy the bold and satisfying taste of coffee in every piece.</p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="bg-[#D8AC80] w-full md:w-[480px] md:h-[92px] min-h-[92px] rounded-[20px] p-4 md:py-3 md:px-5 flex items-center gap-4 text-left">
                <div className="shrink-0 w-12 h-12 flex items-center justify-center text-primary">
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5 6.5v4c0 4.5 3 7.5 7 8.5 4-1 7-4 7-8.5v-4H5z" />
                    {/* Dashed stitching inset path shifted up 2 units */}
                    <path d="M7 8v2c0 3 2 5 5 5.8 3-0.8 5-2.8 5-5.8v-2" stroke="#D8AC80" strokeWidth="1" strokeDasharray="1.5, 1.5" fill="none" />
                    <path d="M5 3.5h14v2.5l-7 2.5-7-2.5V3.5z" stroke="#D8AC80" strokeWidth="1.2" strokeLinejoin="round" />
                    <circle cx="12" cy="5.5" r="1" fill="#D8AC80" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm md:text-base tracking-tight">Easy To Carry</h4>
                  <p className="text-primary/90 text-[11px] md:text-xs font-medium mt-0.5 leading-snug">Perfect for pockets, bags, desks, and travel.</p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="bg-[#D8AC80] w-full md:w-[480px] md:h-[92px] min-h-[92px] rounded-[20px] p-4 md:py-3 md:px-5 flex items-center gap-4 text-left">
                <div className="shrink-0 w-12 h-12 flex items-center justify-center text-primary">
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                    <g transform="translate(12, 12) rotate(-35)">
                      <path d="M-4.5 -1.5 L-9 -4.5 C-9.5 -4.8 -10 -4.5 -10 -4 V4 C-10 4.5 -9.5 4.8 -9 4.5 L-4.5 -1.5 Z" />
                      <path d="M4.5 -1.5 L9 -4.5 C9.5 -4.8 10 -4.5 10 -4 V4 C10 4.5 9.5 4.8 9 4.5 L4.5 -1.5 Z" />
                      <ellipse cx="0" cy="0" rx="6" ry="4" />
                      <path d="M-2.5 -3.5 C-1.5 -1 -1.5 1 -2.5 3.5" fill="none" stroke="#D8AC80" strokeWidth="1" strokeLinecap="round" />
                      <path d="M0 -4 C1 -1 1 1 0 4" fill="none" stroke="#D8AC80" strokeWidth="1" strokeLinecap="round" />
                      <path d="M2.5 -3.5 C3.5 -1 3.5 1 2.5 3.5" fill="none" stroke="#D8AC80" strokeWidth="1" strokeLinecap="round" />
                    </g>
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm md:text-base tracking-tight">Individually Wrapped</h4>
                  <p className="text-primary/90 text-[11px] md:text-xs font-medium mt-0.5 leading-snug">Freshness and hygiene in every candy.</p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="bg-[#D8AC80] w-full md:w-[480px] md:h-[92px] min-h-[92px] rounded-[20px] p-4 md:py-3 md:px-5 flex items-center gap-4 text-left">
                <div className="shrink-0 w-12 h-12 flex items-center justify-center text-primary">
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="2" y="10" width="3" height="1" rx="0.5" />
                    <rect x="1" y="12.5" width="4" height="1" rx="0.5" />
                    <rect x="3" y="15" width="2" height="1" rx="0.5" />
                    <circle cx="13.5" cy="13" r="5.5" />
                    <path d="M13.5 13 L15.5 11" stroke="#D8AC80" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                    <circle cx="13.5" cy="13" r="0.8" fill="#D8AC80" />
                    <rect x="12.5" y="6" width="2" height="1.5" rx="0.25" />
                    <path d="M16.5 8 L17.5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm md:text-base tracking-tight">Anytime Enjoyment</h4>
                  <p className="text-primary/90 text-[11px] md:text-xs font-medium mt-0.5 leading-snug">Great for work, study, travel and everyday refreshment.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PERFECT FOR EVERY MOMENT */}
      <section className="bg-white py-24 px-6 border-y border-[#D6B08C]/15 relative z-0 overflow-visible">
        {/* Subtle decorative watermark */}
        <div className="absolute -top-28 lg:-left-14 -left-8 w-[290px] h-[290px] opacity-90 select-none pointer-events-none">
          <img src={coffee_beans_watermark} alt="Coffee watermark" className="w-full h-full object-contain" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left: Text and Tags */}
          <div className="lg:col-span-6 text-left space-y-6 relative z-10">
            <h2 className="font-sans text-4xl md:text-[54px] font-black text-primary leading-[1.1] text-left">
              Perfect For <br />
              <span className="text-[#D8AC80]">Every Moment</span>
            </h2>

            {/* Moment Filter Tags (Static spans, not interactive buttons) */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {['Work', 'Study', 'Travel', 'Refresh', 'Repeat'].map((tag) => (
                <span
                  key={tag}
                  className="px-6 py-2.5 rounded-full text-xs font-bold border border-primary/30 text-primary bg-transparent tracking-wider select-none"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Static Content */}
            <p className="text-primary/90 text-sm md:text-base font-semibold leading-relaxed max-w-lg pt-2">
              Your perfect coffee companion for every moment of the day.
            </p>

            <div className="pt-4">
              <Link
                to={`/product/${flagshipProduct.id}`}
                className="bg-[#2B140A] hover:bg-[#5B2E17] text-white px-8 py-3.5 rounded-full font-bold text-xs tracking-widest shadow-md transition-all inline-flex items-center gap-2 hover:scale-[1.02] cursor-pointer"
              >
                ORDER NOW &rarr;
              </Link>
            </div>
          </div>

          {/* Right Column: Moment Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative">
              <img
                src={man_holding_box}
                alt="Perfect For Every Moment"
                className="w-full h-auto object-cover rounded-3xl shadow-xl border border-[#D6B08C]/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. SPECIAL OFFER */}
      <section className="py-20 px-6">
        <div
          style={{
            backgroundImage: `url(${offer_bg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'right bottom',
            backgroundRepeat: 'no-repeat',
            backgroundColor: '#F3E6D7'
          }}
          className="max-w-7xl mx-auto border border-[#D6B08C]/30 rounded-[24px] p-8 md:p-12 lg:py-16 lg:px-16 flex flex-col lg:flex-row items-center justify-between relative overflow-hidden shadow-[0_20px_50px_rgba(43,20,10,0.1)]"
        >
          {/* Left Column (Offer Details + Divider Line grouped) */}
          <div className="flex-1 lg:flex-none lg:w-[48%] flex flex-col lg:flex-row items-start lg:items-center justify-start lg:pl-16 gap-6 lg:gap-10 relative z-10">
            <div className="text-left space-y-3 max-w-[280px] w-full">
              <span className="text-xs md:text-[14px] font-medium text-[#2D1408]/85 tracking-wide block">
                Limited Time
              </span>
              <h2 className="font-sans text-3xl md:text-[38px] lg:text-[42px] font-bold text-[#2D1408] leading-tight tracking-tight">
                Special Offer
              </h2>
              <p className="text-[#5C4D43] text-xs md:text-[13px] font-medium leading-relaxed max-w-[280px]">
                Get your favorite coffee candy at an unbeatable price.
              </p>

              <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 items-center text-xs md:text-[13px] text-[#2D1408] font-bold">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-black" />
                  <span>Fast Delivery</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-black" />
                  <span>Secure Checkout</span>
                </span>
              </div>
            </div>

            {/* Vertical Divider Line positioned directly next to text on desktop */}
            <div className="hidden lg:block w-[2.5px] h-32 bg-[#2D1408]/20 shrink-0" />
          </div>

          {/* Middle Column (Price & Order Button) */}
          <div className="flex-1 lg:flex-none lg:w-[24%] flex flex-col items-center justify-center space-y-4 relative z-10 text-center lg:-ml-76">
            <div>
              <span className="text-sm md:text-[18px] text-[#2D1408] line-through decoration-[#D32F2F] font-bold block">₹500</span>
              <span className="font-sans text-4xl md:text-[54px] font-black text-[#2D1408] leading-none mt-1 block">₹399</span>
            </div>
            <button
              onClick={() => handleQuickBuy(flagshipProduct)}
              className="bg-[#2D1408] hover:bg-[#431F0E] text-white px-8 py-3.5 rounded-full font-bold text-xs tracking-widest transition-all duration-300 hover:scale-[1.03] cursor-pointer shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              ORDER NOW &rarr;
            </button>
          </div>

          {/* Right Spacer Column (Allows background image pedestal/product to show) */}
          <div className="hidden lg:block lg:w-[28%]" />
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section id="reviews" className="py-24 px-6 bg-[#FFFDF9] border-t border-[#D6B08C]/15">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          <div className="space-y-3">
            <h2 className="font-sans text-4xl md:text-5xl font-black text-primary">
              Loved by <span className="text-accent">Coffee Lovers</span>
            </h2>
            <p className="text-primary/75 text-sm max-w-md mx-auto font-medium">
              See why customers are making Coffee Candy their daily sweet treat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-brand-tan p-8 rounded-3xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:shadow-md text-left">
              <div className="space-y-4">
                <p className="text-primary/90 text-sm leading-relaxed font-semibold">
                  I keep a pack in my bag all the time. The coffee flavor is rich, and it's perfect when I need a quick refresh during work.
                </p>
              </div>
              <div className="flex items-center justify-between mt-8 text-primary">
                <h5 className="font-extrabold text-sm">Aarav M.</h5>
                <div className="flex gap-0.5 text-primary">
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-brand-tan p-8 rounded-3xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:shadow-md text-left">
              <div className="space-y-4">
                <p className="text-primary/90 text-sm leading-relaxed font-semibold">
                  Love how easy it is to carry around. Great coffee taste without having to make a cup of coffee every time.
                </p>
              </div>
              <div className="flex items-center justify-between mt-8 text-primary">
                <h5 className="font-extrabold text-sm">Priya S.</h5>
                <div className="flex gap-0.5 text-primary">
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-brand-tan p-8 rounded-3xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:shadow-md text-left">
              <div className="space-y-4">
                <p className="text-primary/90 text-sm leading-relaxed font-semibold">
                  The individually wrapped candies are super convenient for travel. Definitely my go-to coffee treat on the go.
                </p>
              </div>
              <div className="flex items-center justify-between mt-8 text-primary">
                <h5 className="font-extrabold text-sm">Rahul K.</h5>
                <div className="flex gap-0.5 text-primary">
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                  <Star className="w-3.5 h-3.5 fill-current text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section id="faq" className="py-24 px-6 max-w-3xl mx-auto relative overflow-visible">
        {/* Decorative heart/coffee watermark */}
        <div className="absolute bottom-20 lg:-right-[320px] md:-right-48 -right-16 w-64 h-64 opacity-90 select-none pointer-events-none z-0">
          <img src={coffee_watermark} alt="watermark" className="w-full h-full object-contain" />
        </div>

        <div className="text-center space-y-12 relative z-10">
          <div className="space-y-3">
            <h2 className="font-sans text-4xl md:text-5xl font-black text-primary">
              Frequently Asked <span className="text-accent">Questions</span>
            </h2>
          </div>

          <div className="space-y-4 text-left">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-brand-tan rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-6 font-extrabold text-[#2B140A] text-base text-left transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-secondary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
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
                        <div className="px-6 pb-6 pt-1 text-sm text-[#2B140A]/85 leading-relaxed border-t border-[#2B140A]/10">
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
        <div
          style={{
            backgroundImage: `url(${banner_bg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
          className="relative text-white border border-[#D6B08C]/25 rounded-3xl p-8 md:p-12 lg:py-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden shadow-2xl lg:min-h-[180px]"
        >
          {/* Left Column: Heading and Paragraph */}
          <div className="lg:col-span-7 text-left space-y-3 relative z-10">
            <h2 className="font-sans text-2xl md:text-[32px] font-black leading-tight">
              Take your Coffee <span className="text-accent">Anywhere.</span>
            </h2>
            <p className="text-white/80 text-sm md:text-base leading-relaxed font-medium">
              Rich taste. Easy to carry. Enjoy anytime.
            </p>
          </div>

          {/* Middle Column: Empty spacer to let the centered pedestal image show */}
          <div className="lg:col-span-2 hidden lg:block" />

          {/* Right Column: Order Now button */}
          <div className="lg:col-span-3 flex lg:justify-end justify-start relative z-10">
            <button
              onClick={() => handleQuickBuy(flagshipProduct)}
              className="bg-accent hover:bg-white text-primary px-8 py-3.5 rounded-2xl font-extrabold text-xs tracking-widest hover:scale-[1.03] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer shadow-lg shadow-accent/10"
            >
              ORDER NOW &rarr;
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
