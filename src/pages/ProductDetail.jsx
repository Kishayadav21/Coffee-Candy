import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import { useCart } from '../context/CartContext';
import { Star, ShieldCheck, Heart, ArrowLeft, Plus, Minus, ShoppingBag, CreditCard, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useOrders();
  const { addToCart, setIsCartOpen } = useCart();
  
  const product = products.find((p) => p.id === id) || products[0];

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  
  // Custom mock gallery images based on main image
  const galleryImages = [
    product.image,
    // Secondary aesthetic representations
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?q=80&w=600&auto=format&fit=crop'
  ];
  const [selectedImage, setSelectedImage] = useState(galleryImages[0]);

  const handleQtyChange = (val) => {
    if (val < 1) return;
    setQuantity(val);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsCartOpen(true);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto text-left">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs font-semibold text-secondary mb-8">
        <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Store
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-gray-400">Products</span>
        <ChevronRight className="w-3 h-3" />
        <span className="text-primary line-clamp-1">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <motion.div
            layout
            className="aspect-[4/3] rounded-3xl overflow-hidden border border-accent/20 bg-white shadow-md"
          >
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="flex gap-4">
            {galleryImages.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(img)}
                className={`w-24 aspect-[4/3] rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                  selectedImage === img 
                    ? 'border-primary shadow-md' 
                    : 'border-accent/15 hover:border-accent/40'
                }`}
              >
                <img src={img} alt="preview" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Details & Actions */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            {/* Tag / Review header */}
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 bg-accent/20 border border-accent/30 text-primary font-bold text-[10px] uppercase tracking-wider rounded">
                Top Rated Candy
              </span>
              <div className="flex items-center gap-1 text-xs text-secondary font-bold">
                <Star className="w-4 h-4 fill-current text-amber-500" />
                <span className="text-primary">{product.rating}</span>
                <span className="text-gray-400">({product.reviewsCount} reviews)</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary">
              {product.name}
            </h1>

            {/* Price section */}
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-extrabold text-primary">₹{product.price}</span>
              <span className="text-sm text-gray-500 line-through">MRP ₹{product.mrp}</span>
              <span className="text-xs text-green-700 font-extrabold bg-green-50 px-2 py-0.5 rounded">
                Save {Math.round(((product.mrp - product.price) / product.mrp) * 100)}%
              </span>
            </div>

            {/* Description Mini */}
            <p className="text-secondary text-sm leading-relaxed">
              {product.description}
            </p>

            {/* Quantity Selector */}
            <div className="space-y-2 pt-2">
              <label className="block text-xs uppercase tracking-wider text-secondary font-semibold">
                Select Quantity
              </label>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-accent/30 bg-white rounded-xl overflow-hidden">
                  <button
                    onClick={() => handleQtyChange(quantity - 1)}
                    className="p-3 text-secondary hover:bg-accent/10 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-bold min-w-[32px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQtyChange(quantity + 1)}
                    className="p-3 text-secondary hover:bg-accent/10 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                {product.stock <= 10 && (
                  <span className="text-xs text-red-600 font-bold">
                    Only {product.stock} boxes left in stock!
                  </span>
                )}
              </div>
            </div>

            {/* Custom tabs */}
            <div className="pt-4 space-y-4">
              <div className="border-b border-accent/20 flex gap-6 text-sm font-semibold">
                <button
                  onClick={() => setActiveTab('description')}
                  className={`pb-2.5 border-b-2 transition-all cursor-pointer ${
                    activeTab === 'description'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-secondary hover:text-primary'
                  }`}
                >
                  Description
                </button>
                <button
                  onClick={() => setActiveTab('benefits')}
                  className={`pb-2.5 border-b-2 transition-all cursor-pointer ${
                    activeTab === 'benefits'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-secondary hover:text-primary'
                  }`}
                >
                  Benefits
                </button>
                <button
                  onClick={() => setActiveTab('ingredients')}
                  className={`pb-2.5 border-b-2 transition-all cursor-pointer ${
                    activeTab === 'ingredients'
                      ? 'border-primary text-primary'
                      : 'border-transparent text-secondary hover:text-primary'
                  }`}
                >
                  Ingredients
                </button>
              </div>

              {/* Tab views */}
              <div className="min-h-[100px] text-sm text-secondary leading-relaxed">
                {activeTab === 'description' && (
                  <p>{product.description} Crafted carefully for direct focus boost, zero artificial flavoring and long lasting satisfaction.</p>
                )}
                {activeTab === 'benefits' && (
                  <ul className="space-y-1.5 list-disc pl-5">
                    {product.benefits.map((b, idx) => (
                      <li key={idx} className="font-medium">{b}</li>
                    ))}
                  </ul>
                )}
                {activeTab === 'ingredients' && (
                  <p>{product.ingredients}</p>
                )}
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-accent/15">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-white hover:bg-accent/15 text-primary border-2 border-primary py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-sm transition-all text-sm"
            >
              <ShoppingBag className="w-5 h-5" />
              Add To Cart
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 bg-primary hover:bg-secondary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all text-sm"
            >
              <CreditCard className="w-5 h-5" />
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
