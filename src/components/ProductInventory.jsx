import React, { useState } from 'react';

const ProductInventory = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', quantity: '' });
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.quantity) return;

    if (editId !== null) {
      setProducts(products.map(p => p.id === editId ? { ...form, id: editId } : p));
      setEditId(null);
    } else {
      setProducts([...products, { ...form, id: Date.now() }]);
    }
    setForm({ name: '', price: '', quantity: '' });
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">📦 Product Inventory App</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-8 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Product Name</label>
          <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Wireless Mouse" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Price ($)</label>
          <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-emerald-500" placeholder="29.99" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Quantity</label>
          <input type="number" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-emerald-500" placeholder="10" />
        </div>
        <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-4 rounded-lg font-medium transition">
          {editId !== null ? 'Update Product' : 'Add Product'}
        </button>
      </form>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.length === 0 ? (
          <p className="text-gray-500 col-span-full text-center py-4">No products in inventory.</p>
        ) : (
          products.map(p => {
            const isLowStock = parseInt(p.quantity) < 5;
            return (
              <div key={p.id} className={`p-5 rounded-xl border relative shadow-sm flex flex-col justify-between transition-all ${isLowStock ? 'bg-orange-50 border-orange-300 ring-2 ring-orange-200' : 'bg-white border-gray-200'}`}>
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-800">{p.name}</h3>
                    {isLowStock && <span className="bg-orange-600 text-white text-xs px-2 py-1 rounded-full font-bold uppercase tracking-wider">Low Stock</span>}
                  </div>
                  <p className="text-gray-600 text-lg font-semibold mb-1">${parseFloat(p.price).toFixed(2)}</p>
                  <p className={`text-sm font-medium ${isLowStock ? 'text-orange-700' : 'text-gray-500'}`}>Stock Remaining: {p.quantity}</p>
                </div>
                
                <div className="mt-4 flex justify-end space-x-2 pt-4 border-t border-dashed border-gray-200">
                  <button onClick={() => { setForm(p); setEditId(p.id); }} className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded-md text-sm font-medium transition">Edit</button>
                  <button onClick={() => setProducts(products.filter(item => item.id !== p.id))} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm font-medium transition">Delete</button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ProductInventory;