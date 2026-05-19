import React, { useState } from 'react';

const bookLibrary = () => {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: '', author: '', year: '' });
  const [editId, setEditId] = useState(null);
  
  // Filtering Criteria
  const [filterAuthor, setFilterAuthor] = useState('');
  const [filterYear, setFilterYear] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.author || !form.year) return;

    if (editId !== null) {
      setBooks(books.map(b => b.id === editId ? { ...form, id: editId } : b));
      setEditId(null);
    } else {
      setBooks([...books, { ...form, id: Date.now() }]);
    }
    setForm({ title: '', author: '', year: '' });
  };

  const filteredBooks = books.filter(b => 
    b.author.toLowerCase().includes(filterAuthor.toLowerCase()) &&
    b.year.includes(filterYear)
  );

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">📚 Book Library System</h2>

      {/* Complex Conditional Sorting Layout Filter row */}
      <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-6 flex flex-wrap gap-4">
        <div className="flex-1 min-w-[200px]">
          <input type="text" value={filterAuthor} onChange={e => setFilterAuthor(e.target.value)} className="w-full p-2 border rounded-lg outline-none text-sm focus:ring-2 focus:ring-teal-500" placeholder="🔍 Filter by Author" />
        </div>
        <div className="flex-1 min-w-[200px]">
          <input type="number" value={filterYear} onChange={e => setFilterYear(e.target.value)} className="w-full p-2 border rounded-lg outline-none text-sm focus:ring-2 focus:ring-teal-500" placeholder="📅 Filter by Year" />
        </div>
      </div>

      {/* Main Execution Entry Input Form */}
      <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-8 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Book Title</label>
          <input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-teal-500" placeholder="The Great Gatsby" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Author</label>
          <input type="text" value={form.author} onChange={e => setForm({...form, author: e.target.value})} className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-teal-500" placeholder="F. Scott Fitzgerald" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Published Year</label>
          <input type="number" value={form.year} onChange={e => setForm({...form, year: e.target.value})} className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-teal-500" placeholder="1925" />
        </div>
        <button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded-lg font-medium transition">
          {editId !== null ? 'Update Book' : 'Add Book'}
        </button>
      </form>

      {/* Grid Display Interface layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredBooks.length === 0 ? (
          <p className="text-gray-500 col-span-full text-center py-4">No volumes registered matching this filtration criteria criteria.</p>
        ) : (
          filteredBooks.map(b => (
            <div key={b.id} className="p-5 bg-white border border-gray-200 rounded-xl shadow-sm flex justify-between items-center hover:shadow-md transition">
              <div>
                <h4 className="text-xl font-bold text-gray-800">{b.title}</h4>
                <p className="text-gray-600 font-medium">By {b.author}</p>
                <span className="inline-block mt-2 text-xs bg-teal-50 text-teal-700 px-2 py-1 rounded-md font-semibold border border-teal-100">Release: {b.year}</span>
              </div>
              <div className="flex flex-col space-y-2">
                <button onClick={() => { setForm(b); setEditId(b.id); }} className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded-md text-sm font-medium transition">Edit</button>
                <button onClick={() => setBooks(books.filter(item => item.id !== b.id))} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm font-medium transition">Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default bookLibrary;