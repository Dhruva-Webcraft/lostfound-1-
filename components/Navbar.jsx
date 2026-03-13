import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Sun, Moon, Menu, X, Compass } from 'lucide-react';

export default function Navbar({ darkMode, toggleDark, onReportClick, onSearch, searchQuery }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-card shadow-2xl py-3'
            : 'bg-transparent py-5'
        }`}
        style={{ borderBottom: scrolled ? '1px solid var(--border)' : 'none', backdropFilter: scrolled ? 'blur(20px)' : 'none' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2 cursor-pointer flex-shrink-0"
            onClick={() => scrollTo('hero')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <div className="relative w-9 h-9 flex items-center justify-center rounded-xl"
              style={{ background: 'linear-gradient(135deg, #F59E0B, #F97316)', boxShadow: '0 4px 20px rgba(245,158,11,0.4)' }}>
              <Compass size={18} color="#0A0A0F" strokeWidth={2.5} />
            </div>
            <span className="font-display font-bold text-xl tracking-tight hidden sm:block"
              style={{ color: 'var(--text-primary)' }}>
              re<span style={{ color: '#F59E0B' }}>Found</span>
            </span>
          </motion.div>

          {/* Center nav links */}
          <div className="hidden md:flex items-center gap-1">
            {['items', 'stats'].map((id, i) => (
              <motion.button
                key={id}
                onClick={() => scrollTo(id)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all hover:bg-white/5"
                style={{ color: 'var(--text-muted)' }}
                whileHover={{ color: 'var(--text-primary)' }}
              >
                {id === 'items' ? 'Browse Items' : 'Statistics'}
              </motion.button>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Search toggle */}
            <AnimatePresence mode="wait">
              {searchOpen ? (
                <motion.div
                  key="search-open"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 220, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                  className="overflow-hidden"
                >
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search items..."
                    value={searchQuery}
                    onChange={e => onSearch(e.target.value)}
                    className="input-premium w-full px-3 py-2 rounded-lg text-sm"
                    onBlur={() => { if (!searchQuery) setSearchOpen(false); }}
                  />
                </motion.div>
              ) : (
                <motion.button
                  key="search-closed"
                  onClick={() => setSearchOpen(true)}
                  className="p-2 rounded-lg transition-all hover:bg-white/5"
                  style={{ color: 'var(--text-muted)' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Search size={18} />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Dark mode */}
            <motion.button
              onClick={toggleDark}
              className="p-2 rounded-lg transition-all hover:bg-white/5"
              style={{ color: 'var(--text-muted)' }}
              whileHover={{ scale: 1.05, rotate: 15 }}
              whileTap={{ scale: 0.95 }}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </motion.button>

            {/* Report button */}
            <motion.button
              onClick={onReportClick}
              className="btn-gold hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <MapPin size={15} strokeWidth={2.5} />
              Report Item
            </motion.button>

            {/* Mobile menu */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-white/5 transition-all"
              style={{ color: 'var(--text-muted)' }}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              <div className="px-4 py-4 flex flex-col gap-2">
                <button onClick={() => scrollTo('items')} className="text-left px-4 py-3 rounded-xl hover:bg-white/5 text-sm" style={{ color: 'var(--text-muted)' }}>Browse Items</button>
                <button onClick={() => scrollTo('stats')} className="text-left px-4 py-3 rounded-xl hover:bg-white/5 text-sm" style={{ color: 'var(--text-muted)' }}>Statistics</button>
                <button onClick={() => { onReportClick(); setMobileOpen(false); }} className="btn-gold flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm mt-2">
                  <MapPin size={15} />
                  Report Item
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
