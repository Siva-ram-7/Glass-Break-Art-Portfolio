import { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const [activeCategory, setActiveCategory] = useState('All');
  const location = useLocation();

  // Keep subtle prismatic default aura on Contact & Admin routes
  const effectiveAura = location.pathname === '/' ? activeCategory : 'All';

  return (
    <div className="relative min-h-screen flex flex-col bg-[#07070c] text-slate-100">
      <ScrollToTop />
      <AmbientBackground activeCategory={effectiveAura} />
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />
            }
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route
            path="*"
            element={
              <HomePage
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />
            }
          />
        </Routes>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
}
