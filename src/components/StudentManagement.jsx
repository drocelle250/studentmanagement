import React, { useState } from 'react';

const StudentManagement = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', age: '', studentClass: '' });
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.age || !form.studentClass) return;

    if (editId !== null) {
      setStudents(students.map(s => s.id === editId ? { ...form, id: editId } : s));
      setEditId(null);
    } else {
      setStudents([...students, { ...form, id: Date.now() }]);
    }
    setForm({ name: '', age: '', studentClass: '' });
  };

  const handleEdit = (student) => {
    setForm({ name: student.name, age: student.age, studentClass: student.studentClass });
    setEditId(student.id);
  };

  const handleDelete = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">🎓 Student Management System</h2>
      
      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-8 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Name</label>
          <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="John Doe" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Age</label>
          <input type="number" value={form.age} onChange={e => setForm({...form, age: e.target.value})} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="16" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Class</label>
          <input type="text" value={form.studentClass} onChange={e => setForm({...form, studentClass: e.target.value})} className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Grade 10" />
        </div>
        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg font-medium transition">
          {editId !== null ? 'Update Student' : 'Add Student'}
        </button>
      </form>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700 uppercase text-sm">
              <th className="p-4 border-b">Name</th>
              <th className="p-4 border-b">Age</th>
              <th className="p-4 border-b">Class</th>
              <th className="p-4 border-b text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {students.length === 0 ? (
              <tr><td colSpan="4" className="p-4 text-center text-gray-500">No students recorded yet.</td></tr>
            ) : (
              students.map(s => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-800">{s.name}</td>
                  <td className="p-4 text-gray-600">{s.age}</td>
                  <td className="p-4 text-gray-600">{s.studentClass}</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => handleEdit(s)} className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded-md text-sm font-medium transition">Edit</button>
                    <button onClick={() => handleDelete(s.id)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm font-medium transition">Delete</button>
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

export default StudentManagement;