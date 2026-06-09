import React, { useState } from 'react';
import { useOrders } from '../../context/OrderContext';
import { Plus, Edit2, Trash2, X, Archive, AlertCircle } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useOrders();
  const { showToast } = useToast();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null); // null means adding a new product

  // Form States
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [mrp, setMrp] = useState('');
  const [stock, setStock] = useState('');
  const [description, setDescription] = useState('');
  const [benefitsText, setBenefitsText] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [image, setImage] = useState('');

  const openAddForm = () => {
    setEditingProduct(null);
    setName('');
    setPrice('');
    setMrp('');
    setStock('');
    setDescription('');
    setBenefitsText('');
    setIngredients('');
    setImage('https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop');
    setIsFormOpen(true);
  };

  const openEditForm = (prod) => {
    setEditingProduct(prod);
    setName(prod.name);
    setPrice(prod.price);
    setMrp(prod.mrp);
    setStock(prod.stock);
    setDescription(prod.description);
    setBenefitsText(prod.benefits.join(', '));
    setIngredients(prod.ingredients);
    setImage(prod.image);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (!name || !price || !stock) {
      showToast('Name, Price, and Stock are required fields.', 'error');
      return;
    }

    const payload = {
      name,
      price: Number(price),
      mrp: Number(mrp) || Number(price),
      stock: Number(stock),
      description,
      benefits: benefitsText.split(',').map((b) => b.trim()).filter(Boolean),
      ingredients,
      image
    };

    if (editingProduct) {
      updateProduct({ ...editingProduct, ...payload });
    } else {
      addProduct(payload);
    }
    
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-8 text-left relative">
      {/* Top Header Controls */}
      <div className="bg-white p-6 rounded-3xl border border-accent/15 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
        <h3 className="font-serif text-xl font-bold text-primary flex items-center gap-2">
          <Archive className="w-5 h-5 text-accent" /> Candies Inventory Catalog ({products.length})
        </h3>
        
        <button
          onClick={openAddForm}
          className="bg-primary hover:bg-secondary text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5" /> Add New Candy
        </button>
      </div>

      {/* Catalog Table */}
      <div className="bg-white border border-accent/15 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-accent/10 bg-brand-bg/40 text-gray-500 font-bold uppercase tracking-wider">
                <th className="py-4 px-6">Product Details</th>
                <th className="py-4 px-6">Current Cost</th>
                <th className="py-4 px-6">MRP / discount</th>
                <th className="py-4 px-6">Inventory Stock</th>
                <th className="py-4 px-6 text-center">Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-accent/10 font-medium text-secondary">
              {products.map((prod) => (
                <tr key={prod.id} className="hover:bg-brand-bg/20">
                  {/* Photo & Name */}
                  <td className="py-4 px-6 flex items-center gap-4">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-12 h-12 rounded-lg object-cover border border-accent/15 flex-shrink-0"
                    />
                    <div>
                      <h4 className="font-serif font-bold text-primary text-sm line-clamp-1">{prod.name}</h4>
                      <span className="text-[10px] text-gray-400 block line-clamp-1">{prod.description}</span>
                    </div>
                  </td>

                  {/* price */}
                  <td className="py-4 px-6">
                    <span className="font-bold text-primary text-sm">₹{prod.price}</span>
                  </td>

                  {/* MRP */}
                  <td className="py-4 px-6 space-y-0.5">
                    <span className="text-gray-400 line-through">₹{prod.mrp}</span>
                    {prod.mrp > prod.price && (
                      <span className="text-[9px] text-green-700 font-bold block bg-green-50 px-1 py-0.5 rounded w-max">
                        {Math.round(((prod.mrp - prod.price) / prod.mrp) * 100)}% Off
                      </span>
                    )}
                  </td>

                  {/* stock status */}
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      prod.stock === 0
                        ? 'bg-red-50 text-red-700'
                        : prod.stock <= 30
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-green-50 text-green-700'
                    }`}>
                      {prod.stock === 0 ? 'Out of Stock' : `${prod.stock} Boxes`}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6 text-center">
                    <div className="flex justify-center items-center gap-2">
                      <button
                        onClick={() => openEditForm(prod)}
                        className="text-gray-400 hover:text-primary p-2 rounded-full hover:bg-brand-bg transition-colors"
                        title="Edit Product"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => {
                          if (confirm(`Remove ${prod.name} from catalog list?`)) {
                            deleteProduct(prod.id);
                          }
                        }}
                        className="text-gray-400 hover:text-red-600 p-2 rounded-full hover:bg-red-50 transition-colors"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pop-up modal Form details */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-primary/60 backdrop-blur-sm" onClick={() => setIsFormOpen(false)} />
          
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-8 shadow-2xl border border-accent/25 max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setIsFormOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-brand-bg text-secondary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-primary mb-6">
              {editingProduct ? 'Edit Candy Details' : 'Add New Candy to Catalog'}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs font-semibold text-secondary">
              <div className="space-y-1">
                <label className="block uppercase tracking-wider text-secondary">Product Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
<<<<<<< HEAD
                  placeholder="e.g. Premium Candy Box"
=======
                  placeholder="e.g. Mocha Cream Squares"
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
                  className="w-full bg-brand-bg border border-accent/30 rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary font-bold"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block uppercase tracking-wider text-secondary">Offer Price (₹)</label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="399"
                    className="w-full bg-brand-bg border border-accent/30 rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary font-bold"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="block uppercase tracking-wider text-secondary">MRP Standard (₹)</label>
                  <input
                    type="number"
                    value={mrp}
                    onChange={(e) => setMrp(e.target.value)}
                    placeholder="500"
                    className="w-full bg-brand-bg border border-accent/30 rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block uppercase tracking-wider text-secondary">Stock Qty</label>
                  <input
                    type="number"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    placeholder="100"
                    className="w-full bg-brand-bg border border-accent/30 rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary font-bold"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block uppercase tracking-wider text-secondary">Mock Image Link</label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-brand-bg border border-accent/30 rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="block uppercase tracking-wider text-secondary">Product Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell clients about flavor intensity, roasts..."
                  rows={3}
                  className="w-full bg-brand-bg border border-accent/30 rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="block uppercase tracking-wider text-secondary">Benefits (comma-separated)</label>
                <input
                  type="text"
                  value={benefitsText}
                  onChange={(e) => setBenefitsText(e.target.value)}
                  placeholder="e.g. Sugar-free, Real Roast extract, Travel-ready"
                  className="w-full bg-brand-bg border border-accent/30 rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="block uppercase tracking-wider text-secondary">Ingredients List</label>
                <input
                  type="text"
                  value={ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
<<<<<<< HEAD
                  placeholder="Natural fruit extracts, cane sugar, pectin..."
=======
                  placeholder="Real Coffee extracts, Plant Creamer, Stevia..."
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
                  className="w-full bg-brand-bg border border-accent/30 rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary font-medium"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-secondary text-white py-4 rounded-xl font-bold transition-all shadow-md mt-4 text-xs cursor-pointer"
              >
                {editingProduct ? 'Save Updates' : 'Publish Product to Catalog'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
