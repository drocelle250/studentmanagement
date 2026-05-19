import React, { useState } from 'react';

const CartManager = () => {
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', quantity: 1 });

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;

    const existingItem = cart.find(item => item.name.toLowerCase() === form.name.toLowerCase());
    if (existingItem) {
      setCart(cart.map(item => item.name.toLowerCase() === form.name.toLowerCase() ? { ...item, quantity: item.quantity + parseInt(form.quantity) } : item));
    } else {
      setCart([...cart, { ...form, id: Date.now(), price: parseFloat(form.price), quantity: parseInt(form.quantity) }]);
    }
    setForm({ name: '', price: '', quantity: 1 });
  };

  const updateQuantity = (id, amount) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + amount;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  // Dynamic Total Calculation
  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">🛒 Simple Cart Manager</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Inputs Container */}
        <div className="lg:col-span-1 bg-gray-50 p-6 rounded-xl border border-gray-200 h-fit">
          <h3 className="text-lg font-bold text-gray-700 mb-4">Add Item</h3>
          <form onSubmit={handleAddToCart} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Item Name</label>
              <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-cyan-500" placeholder="Coffee Beans" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Price ($)</label>
              <input type="number" step="0.01" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-cyan-500" placeholder="14.99" />
            </div>
            <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-2 rounded-lg font-medium transition">Add to Cart</button>
          </form>
        </div>

        {/* Dynamic Summary Cards Container */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold text-gray-700">Shopping Cart Display</h3>
          
          {cart.length === 0 ? (
            <p className="text-gray-500 py-4">Your cart is empty.</p>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl shadow-sm">
                    <div>
                      <h4 className="font-bold text-gray-800 text-lg">{item.name}</h4>
                      <p className="text-gray-500 text-sm">${item.price.toFixed(2)} each</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                        <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-1 hover:bg-gray-200 text-gray-600 font-bold">-</button>
                        <span className="px-3 font-semibold text-gray-800">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-1 hover:bg-gray-200 text-gray-600 font-bold">+</button>
                      </div>
                      <p className="font-bold text-gray-700 min-w-[70px] text-right">${(item.price * item.quantity).toFixed(2)}</p>
                      <button onClick={() => setCart(cart.filter(i => i.id !== item.id))} className="text-red-500 hover:text-red-700 font-medium">Remove</button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Dynamic Summary Check-out View */}
              <div className="bg-gradient-to-r from-cyan-700 to-blue-800 text-white p-6 rounded-xl shadow-md flex justify-between items-center">
                <div>
                  <p className="text-cyan-100 text-sm font-medium uppercase tracking-wider">Estimated Balance Total</p>
                  <p className="text-3xl font-black">${totalPrice.toFixed(2)}</p>
                </div>
                <button className="bg-white text-cyan-900 px-5 py-2.5 rounded-lg font-bold hover:bg-cyan-50 transition shadow-sm">Checkout Now</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartManager;