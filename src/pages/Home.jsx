import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Truck, ShieldCheck, Heart, ArrowRight, Plus, HelpCircle, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';

// Custom SVG coffee bean for floating animation
const CoffeeBeanSVG = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M2.5 12C2.5 6.75 6.75 2.5 12 2.5C14.5 2.5 17 3.5 18.75 5.25C19.75 6.25 19 8.25 17 9C15 9.75 13 10.5 11 11.5C9 12.5 7 13.75 6 15.75C5.25 17.75 3.25 18.25 2.25 17.25C1 16 2.5 13.5 2.5 12Z" />
    <path opacity="0.3" d="M12 21.5C17.25 21.5 21.5 17.25 21.5 12C21.5 9.5 20.5 7 18.75 5.25C17.75 4.25 17 6.25 15 7C13 7.75 11 8.5 9 9.5C7 10.5 5 11.75 4 13.75C3.25 15.75 1.25 16.25 2.25 17.25C3.5 18.5 6 17 7.75 15.25C9.5 13.5 12 12.5 12 12.5" />
    <path d="M3.5 15.5C4.5 13.5 6.5 12.25 8.5 11.25C10.5 10.25 12.5 9.5 14.5 8.75C16.5 8 17.25 6 18.25 7" stroke="#F7F3EF" strokeWidth="1.2" strokeLinecap="round" fill="none" />
  </svg>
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
      heading: 'Power Through Projects',
      description: 'Ditch the spills and the long queues. Pop a premium coffee candy during intense focus sessions to maintain high cognitive performance and keep your energy levels steady.',
      image: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?q=80&w=600&auto=format&fit=crop',
    },
    Study: {
      heading: 'Ace Your Exams',
      description: 'Need a midnight study companion? Coffee Candy gives you the precise dose of clean caffeine without the sugar crash, keeping you alert and focused on your books.',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=600&auto=format&fit=crop',
    },
    Travel: {
      heading: 'Fuel the Adventure',
      description: 'No espresso machine on your flights or road trips? No problem. The individually wrapped pockets fit anywhere and deliver a barista-level flavor blast instantly.',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=600&auto=format&fit=crop',
    },
    Refresh: {
      heading: 'The 4 PM Reviver',
      description: 'Combat the mid-afternoon slump. A delightful blend of bold roast and subtle cream cleanses your palate and resets your mind for the rest of the day.',
      image: 'https://images.unsplash.com/photo-1517164850305-99a3e65bb47e?q=80&w=600&auto=format&fit=crop',
    },
    Workout: {
      heading: 'Pre-Workout Shot',
      description: 'Boost your metabolism and increase physical output. Real espresso solids improve focus and output during intense physical sessions.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    }
  };

  // Testimonials Slider State
  const testimonials = [
    {
      name: 'Aarav M.',
      review: 'I keep a pack in my bag all the time. The coffee flavor is rich, and it is perfect when I need a quick refresh during work.',
      rating: 5,
      role: 'Software Engineer',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=150&auto=format&fit=crop'
    },
    {
      name: 'Priya S.',
      review: 'Love how easy it is to carry around. Great coffee taste without having to make a cup of coffee every time.',
      rating: 5,
      role: 'Content Creator',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop'
    },
    {
      name: 'Rahul K.',
      review: 'The individually wrapped candies are super convenient for travel. Definitely my go-to coffee treat on the go.',
      rating: 5,
      role: 'Business Consultant',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop'
    },
    {
      name: 'Sneha P.',
      review: 'Its sugar-free but tastes absolutely divine! Perfect amount of bitterness and sweetness balanced out.',
      rating: 5,
      role: 'Fitness Coach',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop'
    }
  ];
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(null);
  const faqs = [
    {
      q: 'Does it taste like coffee?',
      a: 'Yes, absolutely! It is crafted using real espresso coffee solids, giving you that authentic, aromatic, and rich coffee flavor. It tastes exactly like a fresh-brewed premium roast with a hint of cream.'
    },
    {
      q: 'Is every candy wrapped?',
      a: 'Yes, every single coffee candy is individually wrapped in a premium, double-sealed pocket. This locks in the intense coffee aroma, protects against moisture, and keeps it completely hygienic for you to carry anywhere.'
    },
    {
      q: 'Can I have it daily?',
      a: 'Definitely! Our candies are sweetened naturally with low-glycemic sweeteners, making them keto-friendly and low-calorie. You can enjoy them daily as a clean caffeine boost or sweet craving crusher.'
    },
    {
      q: 'How many candies are included?',
      a: 'Each premium pack contains 40 individually wrapped coffee candies, totaling 100g of pure coffee delight.'
    }
  ];

  const handleQuickBuy = (product) => {
    addToCart(product, 1);
    setIsCartOpen(true);
  };

  return (
    <div id="hero" className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative bg-primary text-white pt-32 pb-24 px-6 overflow-hidden min-h-[90vh] flex items-center">
        {/* Abstract design elements & Parallax Floating Beans */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-secondary/40 via-transparent to-transparent opacity-75 pointer-events-none" />
        
        {/* Floating animated coffee beans */}
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 45, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-28 left-[10%] text-accent/20 w-16 h-16 pointer-events-none hidden md:block"
        >
          <CoffeeBeanSVG className="w-full h-full opacity-35" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 25, 0], rotate: [0, -60, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 left-[20%] text-accent/30 w-12 h-12 pointer-events-none hidden md:block"
        >
          <CoffeeBeanSVG className="w-full h-full opacity-25" />
        </motion.div>

        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 90, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-36 right-[45%] text-accent/20 w-10 h-10 pointer-events-none hidden md:block"
        >
          <CoffeeBeanSVG className="w-full h-full opacity-40" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 30, 0], rotate: [0, 120, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-40 right-[10%] text-accent/30 w-14 h-14 pointer-events-none"
        >
          <CoffeeBeanSVG className="w-full h-full opacity-30" />
        </motion.div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-3 py-1 bg-accent/15 border border-accent/30 text-accent font-bold text-xs uppercase tracking-widest rounded-full"
            >
              Premium Coffee Brand
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]"
            >
              Coffee In <br />
              <span className="text-accent italic font-normal">Your Pocket.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/70 text-lg md:text-xl font-light leading-relaxed max-w-md"
            >
              Enjoy rich coffee flavor anytime, anywhere. Made from real espresso extracts. No brewing required.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <Link
                to={`/product/${flagshipProduct.id}`}
                className="bg-accent hover:bg-white text-primary px-8 py-4 rounded-2xl font-bold text-base shadow-lg shadow-accent/10 hover:shadow-white/10 transition-all flex items-center justify-center gap-2 group"
              >
                Order Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button
                onClick={() => handleNavClick('benefits')}
                className="border border-white/20 hover:border-white/50 text-white px-8 py-4 rounded-2xl font-semibold text-base transition-colors"
              >
                Learn Benefits
              </button>
            </motion.div>
          </div>

          {/* Hero Right Content: Interactive 3D Package Showcase */}
          <div className="lg:col-span-6 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 80, delay: 0.2 }}
              className="relative w-full max-w-[420px] aspect-[4/3] rounded-3xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between shadow-2xl backdrop-blur-md group hover:border-accent/40 transition-colors overflow-hidden"
              style={{ perspective: 1000 }}
            >
              {/* Glossy Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 group-hover:left-[100%] transition-all duration-1000 pointer-events-none" />
              
              {/* Package Details */}
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] text-accent uppercase font-bold tracking-widest bg-accent/10 px-2.5 py-0.5 rounded border border-accent/20">
                    Premium Candy
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white mt-2">COFFEE CANDY</h3>
                  <p className="text-[10px] text-white/50 tracking-wider">ESPRESSO FLAVOR</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-white/40 font-bold block">NET WEIGHT</span>
                  <span className="text-sm text-accent font-extrabold block">100g (40 pcs)</span>
                </div>
              </div>

              {/* Candy showcase container with individual mock candies inside */}
              <div className="flex justify-center items-center gap-4 py-8 relative">
                {/* Simulated wrapped candy 1 */}
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.05 }}
                  className="bg-primary/90 border border-accent/30 rounded-xl p-3 w-28 text-center shadow-lg relative cursor-pointer"
                >
                  <div className="text-[10px] font-bold text-accent uppercase tracking-wider">COFFEE</div>
                  <div className="w-8 h-8 mx-auto my-1.5 flex items-center justify-center text-xl">🫘</div>
                  <div className="text-[8px] text-white/60">Real Extract</div>
                </motion.div>

                {/* Simulated wrapped candy 2 */}
                <motion.div
                  whileHover={{ rotate: -10, scale: 1.05 }}
                  className="bg-secondary/95 border border-accent/20 rounded-xl p-3 w-28 text-center shadow-lg relative cursor-pointer"
                >
                  <div className="text-[10px] font-bold text-accent uppercase tracking-wider">CANDY</div>
                  <div className="w-8 h-8 mx-auto my-1.5 flex items-center justify-center text-xl">☕</div>
                  <div className="text-[8px] text-white/60">Rich Brew</div>
                </motion.div>
              </div>

              <div className="flex justify-between items-center border-t border-white/10 pt-4">
                <span className="text-xs text-white/45 italic">Individually Wrapped</span>
                <span className="font-serif text-accent font-bold text-lg">₹399 Only</span>
              </div>
            </motion.div>

            {/* Small floating particles */}
            <span className="absolute top-10 right-10 text-3xl opacity-50 select-none animate-bounce">✨</span>
            <span className="absolute bottom-5 left-10 text-xl opacity-40 select-none animate-ping">🫘</span>
          </div>
        </div>
      </section>

      {/* 2. TRUST SECTION */}
      <section className="bg-white py-12 px-6 border-b border-accent/15">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Card 1 */}
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-secondary mb-3">
              <Star className="w-6 h-6 fill-current text-secondary" />
            </div>
            <h4 className="font-serif text-xl font-bold text-primary">4.95/5 Rating</h4>
            <p className="text-xs text-secondary mt-1">Loved by 1,000+ Customers</p>
          </div>
          {/* Card 2 */}
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-secondary mb-3">
              <span className="text-lg font-bold text-secondary">👥</span>
            </div>
            <h4 className="font-serif text-xl font-bold text-primary">10,000+ Users</h4>
            <p className="text-xs text-secondary mt-1">Happy Coffee Candy Lovers</p>
          </div>
          {/* Card 3 */}
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-secondary mb-3">
              <Truck className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-xl font-bold text-primary">Fast Delivery</h4>
            <p className="text-xs text-secondary mt-1">Free Shipping on orders above ₹499</p>
          </div>
          {/* Card 4 */}
          <div className="flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-secondary mb-3">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-xl font-bold text-primary">Secure Checkout</h4>
            <p className="text-xs text-secondary mt-1">100% Safe Payments & Cash on Delivery</p>
          </div>
        </div>
      </section>

      {/* 3. WHY COFFEE CANDY SECTION */}
      <section id="benefits" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Lifestyle Image */}
          <div className="lg:col-span-6 relative">
            <div className="absolute inset-0 bg-accent/15 rounded-3xl translate-x-4 translate-y-4 -z-10" />
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop"
              alt="Enjoying Coffee Candy"
              className="w-full aspect-square object-cover rounded-3xl shadow-xl border border-accent/20"
            />
          </div>

          {/* Right Content Benefit Cards */}
          <div className="lg:col-span-6 text-left space-y-8">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-secondary">Made For Coffee Lovers</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mt-2">Why Coffee Candy?</h2>
              <p className="text-secondary text-sm mt-3 leading-relaxed">
                Enjoy authentic aroma and premium roast kick in bite-sized sweets designed for modern high-performance lifestyles.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Feature 1 */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white border border-accent/15 p-5 rounded-2xl flex gap-3 text-left shadow-sm hover:shadow-md transition-all"
              >
                <span className="text-2xl mt-0.5">🫘</span>
                <div>
                  <h4 className="font-bold text-primary text-sm">Rich Coffee Flavor</h4>
                  <p className="text-secondary text-xs mt-1">Enjoy the aromatic and rich taste of coffee in every piece.</p>
                </div>
              </motion.div>

              {/* Feature 2 */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white border border-accent/15 p-5 rounded-2xl flex gap-3 text-left shadow-sm hover:shadow-md transition-all"
              >
                <span className="text-2xl mt-0.5">💼</span>
                <div>
                  <h4 className="font-bold text-primary text-sm">Easy To Carry</h4>
                  <p className="text-secondary text-xs mt-1">Fits perfectly in your pockets, bags, work desks, and cars.</p>
                </div>
              </motion.div>

              {/* Feature 3 */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white border border-accent/15 p-5 rounded-2xl flex gap-3 text-left shadow-sm hover:shadow-md transition-all"
              >
                <span className="text-2xl mt-0.5">🍬</span>
                <div>
                  <h4 className="font-bold text-primary text-sm">Individually Wrapped</h4>
                  <p className="text-secondary text-xs mt-1">Freshness and hygiene guaranteed in every single pocket pack.</p>
                </div>
              </motion.div>

              {/* Feature 4 */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white border border-accent/15 p-5 rounded-2xl flex gap-3 text-left shadow-sm hover:shadow-md transition-all"
              >
                <span className="text-2xl mt-0.5">⚡</span>
                <div>
                  <h4 className="font-bold text-primary text-sm">Anytime Enjoyment</h4>
                  <p className="text-secondary text-xs mt-1">Great for work slumps, late-night study sessions, or travel refreshers.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PERFECT FOR EVERY MOMENT SECTION */}
      <section className="bg-white py-24 px-6 border-y border-accent/15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Text and Tags Selection */}
          <div className="lg:col-span-6 text-left space-y-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-secondary">A Daily Companion</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mt-2">Perfect For Every Moment</h2>
            </div>

            {/* Tags (Work, Study, Travel, Refresh, Workout) */}
            <div className="flex flex-wrap gap-2.5">
              {Object.keys(moments).map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveMoment(tag)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all border cursor-pointer ${
                    activeMoment === tag
                      ? 'bg-primary border-primary text-white shadow-md'
                      : 'bg-brand-bg border-accent/30 text-primary hover:bg-accent/10'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Dynamic Content card based on tag */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMoment}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <h3 className="font-serif text-2xl font-bold text-primary">
                  {moments[activeMoment].heading}
                </h3>
                <p className="text-secondary text-sm leading-relaxed max-w-lg">
                  {moments[activeMoment].description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="pt-2">
              <Link
                to={`/product/${flagshipProduct.id}`}
                className="bg-primary hover:bg-secondary text-white px-7 py-3.5 rounded-xl font-bold text-sm shadow-md transition-colors inline-flex items-center gap-2"
              >
                Order Now
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Product Image */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMoment}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-accent/20 rounded-3xl -rotate-2 -z-10" />
                <img
                  src={moments[activeMoment].image}
                  alt={activeMoment}
                  className="w-full aspect-[4/3] object-cover rounded-3xl shadow-xl border border-accent/25"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. SPECIAL OFFER BANNER */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="bg-accent/20 border border-accent/40 rounded-[32px] p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden"
        >
          {/* Background circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full translate-x-20 -translate-y-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full -translate-x-20 translate-y-20 pointer-events-none" />

          {/* Offer Details */}
          <div className="lg:col-span-7 text-left space-y-4 relative z-10">
            <span className="text-xs uppercase font-extrabold tracking-widest text-secondary bg-accent/30 px-3 py-1 rounded-full border border-accent/40">
              Limited Time Only
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary">Special Offer Pack</h2>
            <p className="text-secondary text-sm max-w-md">
              Grab your premium Coffee Candy Box today at our promotional introductory price. Hurry, stocks are running out fast!
            </p>
            <div className="flex items-center gap-6 pt-2">
              <div className="text-left">
                <span className="text-xs text-gray-500 line-through block font-medium">MRP ₹500</span>
                <span className="font-serif text-3xl font-extrabold text-primary">₹399</span>
              </div>
              <span className="bg-primary text-white text-xs font-extrabold px-3 py-1.5 rounded-lg uppercase tracking-wide">
                Save 20%
              </span>
            </div>
            <div className="pt-2 flex flex-wrap gap-4 items-center text-xs text-secondary font-bold">
              <span className="flex items-center gap-1">🚚 Fast Delivery</span>
              <span className="text-accent/80">•</span>
              <span className="flex items-center gap-1">🔒 Secure Checkout</span>
            </div>
          </div>

          {/* Action Image/CTA */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end gap-6 relative z-10">
            {/* Visual preview */}
            <div className="bg-white/90 border border-accent/30 rounded-2xl p-4 flex items-center gap-4 shadow-md w-full max-w-sm">
              <img
                src={flagshipProduct.image}
                alt="Product pack"
                className="w-16 h-16 rounded-xl object-cover border border-accent/15"
              />
              <div className="text-left">
                <h4 className="font-serif font-bold text-primary text-sm line-clamp-1">{flagshipProduct.name}</h4>
                <p className="text-xs text-green-700 font-bold mt-0.5">In Stock (Shipped in 24 hrs)</p>
              </div>
            </div>

            <button
              onClick={() => handleQuickBuy(flagshipProduct)}
              className="bg-primary hover:bg-secondary text-white w-full max-w-sm py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/25 transition-all text-base"
            >
              Buy Now - Order Online
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* 6. OUR FLAVORS (CATALOG LISTING) */}
      <section className="bg-white py-24 px-6 border-t border-accent/15">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          <div className="space-y-3">
            <span className="text-xs uppercase font-bold tracking-widest text-secondary">Discover Luxury Candies</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary">Explore Our Flavor Box</h2>
            <p className="text-secondary text-sm max-w-md mx-auto">
              Choose from our curated range of premium coffee candies tailored to satisfy every kind of coffee enthusiast.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {products.map((prod) => (
              <motion.div
                key={prod.id}
                whileHover={{ y: -8 }}
                className="bg-brand-bg rounded-3xl border border-accent/20 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition-all"
              >
                <div>
                  {/* Photo Container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-primary/5">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm border border-accent/20 px-2.5 py-1 rounded-full flex items-center gap-1 text-xs font-bold text-primary shadow-sm">
                      <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                      {prod.rating}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-3">
                    <h3 className="font-serif text-xl font-bold text-primary line-clamp-1">{prod.name}</h3>
                    <p className="text-secondary text-xs leading-relaxed line-clamp-3">
                      {prod.description}
                    </p>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="p-6 pt-0 border-t border-accent/10 flex items-center justify-between mt-4">
                  <div className="text-left">
                    <span className="text-[10px] text-gray-500 line-through block">MRP ₹{prod.mrp}</span>
                    <span className="text-lg font-bold text-primary">₹{prod.price}</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <Link
                      to={`/product/${prod.id}`}
                      className="border border-accent/40 text-primary hover:bg-accent/10 px-3 py-2 rounded-xl text-xs font-bold transition-colors"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => handleQuickBuy(prod)}
                      className="bg-primary hover:bg-secondary text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIAL SECTION */}
      <section id="reviews" className="bg-primary text-white py-24 px-6 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-secondary/35 via-transparent to-transparent opacity-60 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          <div className="space-y-3">
            <span className="text-xs uppercase font-extrabold tracking-widest text-accent">Real Stories</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold">Loved by Coffee Lovers</h2>
            <p className="text-white/60 text-sm max-w-sm mx-auto">
              See why people are making Coffee Candy part of their daily routine.
            </p>
          </div>

          {/* Testimonial Active Slide */}
          <div className="min-h-[220px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-[28px] max-w-2xl w-full text-center space-y-6 shadow-xl backdrop-blur-sm"
              >
                {/* Rating stars */}
                <div className="flex justify-center gap-1 text-accent">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>

                <p className="font-serif text-lg md:text-xl italic leading-relaxed text-white/90">
                  &ldquo;{testimonials[activeTestimonial].review}&rdquo;
                </p>

                {/* Profile Card */}
                <div className="flex items-center justify-center gap-3">
                  <img
                    src={testimonials[activeTestimonial].image}
                    alt={testimonials[activeTestimonial].name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-accent/40"
                  />
                  <div className="text-left">
                    <h4 className="font-bold text-accent text-sm">{testimonials[activeTestimonial].name}</h4>
                    <p className="text-white/50 text-[10px] uppercase tracking-wide font-semibold">
                      {testimonials[activeTestimonial].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Dots */}
          <div className="flex justify-center gap-2.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  activeTestimonial === i ? 'bg-accent w-6' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section id="faq" className="py-24 px-6 max-w-3xl mx-auto">
        <div className="text-center space-y-12">
          <div className="space-y-3">
            <span className="text-xs uppercase font-bold tracking-widest text-secondary">Got Questions?</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary">Frequently Asked Questions</h2>
          </div>

          {/* Accordion Layout */}
          <div className="space-y-4 text-left">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white border border-accent/20 rounded-2xl overflow-hidden transition-all shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-6 font-semibold text-primary text-base text-left hover:bg-accent/5 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-accent transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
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
                        <div className="px-6 pb-6 pt-1 text-sm text-secondary leading-relaxed border-t border-accent/10">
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

      {/* 9. FINAL CTA SECTION */}
      <section className="py-16 px-6 max-w-7xl mx-auto pb-24">
        <div className="bg-primary text-white border border-accent/25 rounded-[32px] p-12 text-center space-y-6 relative overflow-hidden shadow-2xl">
          {/* Background overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-secondary/40 via-transparent to-transparent opacity-50 pointer-events-none" />
          
          <h2 className="font-serif text-3xl md:text-5xl font-bold max-w-xl mx-auto leading-tight relative z-10">
            Take Your Coffee Anywhere.
          </h2>
          <p className="text-white/60 text-sm max-w-md mx-auto relative z-10 leading-relaxed">
            Rich espresso flavor, pocket convenience, and premium clean taste. Order your Coffee Candy Box today.
          </p>
          <div className="pt-4 relative z-10">
            <Link
              to={`/product/${flagshipProduct.id}`}
              className="bg-accent hover:bg-white text-primary px-8 py-4 rounded-2xl font-bold text-base shadow-xl shadow-accent/10 hover:shadow-white/10 transition-all inline-flex items-center gap-2 group"
            >
              Order Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
