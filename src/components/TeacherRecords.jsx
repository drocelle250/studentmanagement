import React, { useState } from 'react';

const TeacherRecords = () => {
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({ name: '', subject: '', phone: '' });
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.subject || !form.phone) return;

    if (editId !== null) {
      setTeachers(teachers.map(t => t.id === editId ? { ...form, id: editId } : t));
      setEditId(null);
    } else {
      setTeachers([...teachers, { ...form, id: Date.now() }]);
    }
    setForm({ name: '', subject: '', phone: '' });
  };

  // Filter Logic
  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(search.toLowerCase()) || 
    t.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">👩‍🏫 Teacher Records</h2>

      {/* Global Filter Search bar */}
      <div className="mb-6">
        <input type="text" value={search} onChange={e => setSearch(e.target.value)} className="w-full md:w-1/3 p-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500" placeholder="🔍 Search by name or subject..." />
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-8 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Teacher Name</label>
          <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500" placeholder="Sarah Jenkins" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Subject</label>
          <input type="text" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500" placeholder="Mathematics" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Phone Number</label>
          <input type="text" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-500" placeholder="555-0199" />
        </div>
        <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg font-medium transition">
          {editId !== null ? 'Update Record' : 'Add Teacher'}
        </button>
      </form>

      {/* Table Display */}
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700 uppercase text-sm">
              <th className="p-4 border-b">Name</th>
              <th className="p-4 border-b">Subject</th>
              <th className="p-4 border-b">Phone</th>
              <th className="p-4 border-b text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredTeachers.length === 0 ? (
              <tr><td colSpan="4" className="p-4 text-center text-gray-500">No matching teacher records found.</td></tr>
            ) : (
              filteredTeachers.map(t => (
                <tr key={t.id} className="hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-800">{t.name}</td>
                  <td className="p-4 text-gray-600">{t.subject}</td>
                  <td className="p-4 text-gray-600">{t.phone}</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => { setForm(t); setEditId(t.id); }} className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded-md text-sm font-medium transition">Edit</button>
                    <button onClick={() => setTeachers(teachers.filter(item => item.id !== t.id))} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm font-medium transition">Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeacherRecords;