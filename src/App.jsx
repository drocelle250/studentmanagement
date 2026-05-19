import { useState } from 'react';
import StudentManagement from './components/StudentManagement';
import ProductInventory from './components/ProductInventory';
import TaskApp from './components/TaskApp';
import TeacherRecords from './components/TeacherRecords';
import CartManager from './components/CartManager';
import BookLibrary from './components/BookLibrary'; // 🌟 Fixed: Capitalized to match usage

const App = () => {
  const [activeTab, setActiveTab] = useState('students');

  const tabs = [
    { id: 'students', name: '🎓 Students' },
    { id: 'inventory', name: '📦 Inventory' },
    { id: 'tasks', name: '✅ Tasks' },
    { id: 'teachers', name: '👩‍🏫 Teachers' },
    { id: 'cart', name: '🛒 Cart' },
    { id: 'library', name: '📚 Library' },
  ];

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar Nav */}
      <aside className="w-64 bg-indigo-900 text-white flex flex-col p-5 space-y-6 shadow-lg">
        <h1 className="text-2xl font-bold tracking-wider border-b border-indigo-700 pb-4">Dashboard</h1>
        <nav className="flex-1 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${
                activeTab === tab.id ? 'bg-indigo-700 shadow-md' : 'hover:bg-indigo-800'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-6xl mx-auto bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          {activeTab === 'students' && <StudentManagement />}
          {activeTab === 'inventory' && <ProductInventory />}
          {activeTab === 'tasks' && <TaskApp />}
          {activeTab === 'teachers' && <TeacherRecords />}
          {activeTab === 'cart' && <CartManager />}
          {activeTab === 'library' && <BookLibrary />}
        </div>
      </main>
    </div>
  );
}; // 🌟 Fixed: Cleaned up closing braces sequence

export default App;