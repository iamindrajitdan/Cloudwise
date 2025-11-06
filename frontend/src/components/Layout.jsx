import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

function Layout({ children, onLogout, darkMode, toggleDarkMode }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/optimizations', label: 'Optimizations', icon: '💡' },
    { path: '/anomalies', label: 'Anomalies', icon: '🚨' },
    { path: '/allocations', label: 'Allocations', icon: '📈' },
    { path: '/savings-plan', label: 'Savings Plan', icon: '💰' },
    { path: '/forecast', label: 'Forecast', icon: '🔮' },
    { path: '/multi-account', label: 'Multi-Account', icon: '🏢' },
    { path: '/tagging', label: 'Tagging', icon: '🏷️' },
    { path: '/spot-advisor', label: 'Spot Advisor', icon: '⚡' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Top Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg sticky top-0 z-50">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-white hover:bg-white/10 p-2 rounded-lg transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <span className="text-3xl">☁️</span> CloudWise
            </h1>
          </div>
          <div className="flex items-center space-x-3">
            <button onClick={toggleDarkMode} className="p-2 rounded-lg text-white hover:bg-white/10 transition">
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button onClick={onLogout} className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg font-medium transition">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 overflow-hidden bg-white dark:bg-slate-800 shadow-xl min-h-screen`}>
          <nav className="p-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition ${
                  location.pathname === item.path
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;
