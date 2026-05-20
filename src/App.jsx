import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LayoutWrapper from './components/layout/LayoutWrapper';

// Pages
import Overview from './pages/Overview';
import Analytics from './pages/Analytics';
import Ecommerce from './pages/Ecommerce';
import Users from './pages/Users';
import Reports from './pages/Reports';
import Integrations from './pages/Integrations';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LayoutWrapper theme={theme} toggleTheme={toggleTheme} />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Overview />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="ecommerce" element={<Ecommerce />} />
          <Route path="users" element={<Users />} />
          <Route path="reports" element={<Reports />} />
          <Route path="integrations" element={<Integrations />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<div className="p-8 flex justify-center items-center h-full"><h2 className="text-2xl font-semibold text-slate-400">Page not found</h2></div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
