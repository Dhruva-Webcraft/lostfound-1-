import { useState, useEffect, useCallback } from 'react';
import Head from 'next/head';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Package, ArrowDown, Sparkles, MapPin, Heart, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';
import ItemCard from '../components/ItemCard';
import ReportForm from '../components/ReportForm';
import Stats from '../components/Stats';
import { CategoryTabs, SearchBar } from '../components/CategoryTabs';

const STORAGE_KEY = 'refound_items_v1';

const SAMPLE_ITEMS = [
  { id: 'sample-1', name: 'Brown Leather Wallet', description: 'Contains several cards and some cash. Found near the main fountain in City Park.', date: '2024-03-10', category: 'found', location: 'City Park', image: null },
  { id: 'sample-2', name: 'iPhone 15 Pro', description: 'Space black iPhone with a cracked bottom corner. Lost on the subway between downtown and uptown.', date: '2024-03-12', category: 'lost', location: 'Subway Line 4', image: null },
  { id: 'sample-3', name: 'House Keys (3 keys)', description: 'Found a set of keys with a small red keychain tag. Left at the coffee shop counter on 5th Ave.', date: '2024-03-11', category: 'found', location: '5th Ave Coffee Shop', image: null },
  { id: 'sample-4', name: 'Blue Denim Jacket', description: 'Medium size blue denim jacket with custom patches on the back. Left at the library.', date: '2024-03-09', category: 'lost', location: 'Central Library', image: null },
  { id: 'sample-5', name: 'Prescription Glasses', description: 'Black frame prescription glasses in a red case. Found on a park bench near the dog run.', date: '2024-03-13', category: 'found', location: 'Riverside Park', image: null },
  { id: 'sample-6', name: 'AirPods Pro Case', description: 'White AirPods Pro charging case, only the case (no earbuds). Lost at the gym locker room.', date: '2024-03-08', category: 'lost', location: 'FitLife Gym', image: null },
];

function SkeletonCard() {
  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="h-44 skeleton" />
      <div className="p-4 space-y-3">
        <div className="h-5 rounded skeleton w-3/4" />
        <div className="h-4 rounded skeleton w-full" />
        <div className="h-4 rounded skeleton w-2/3" />
        <div className="h-px skeleton w-full mt-2" />
        <div className="flex justify-between items-center pt-1">
          <div className="h-4 rounded skeleton w-24" />
          <div className="h-7 rounded-lg skeleton w-16" />
        </div>
      </div>
    </div>
  );
}

function EmptyState({ filter, onReport }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="col-span-full flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
        style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
        <Package size={36} color="rgba(245,158,11,0.5)" strokeWidth={1.5} />
      </div>
      <h3 className="font-display text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
        {filter === 'all' ? 'No items yet' : `No ${filter} items`}
      </h3>
      <p className="text-sm max-w-xs mb-8" style={{ color: 'var(--text-muted)' }}>
        {filter === 'all'
          ? 'Be the first to report a lost or found item and help your community.'
          : `No items in the "${filter}" category yet. Check back soon!`
        }
      </p>
      <motion.button
        onClick={onReport}
        className="btn-gold flex items-center gap-2 px-6 py-3 rounded-xl text-sm"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
      >
        <Plus size={16} />
        Report First Item
      </motion.button>
    </motion.div>
  );
}

function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ type: 'spring', bounce: 0.35, duration: 0.5 }}
      className="flex items-center gap-3 px-5 py-3.5 rounded-2xl text-sm font-medium"
      style={{
        background: type === 'success' ? 'rgba(20,184,166,0.15)' : 'rgba(244,63,94,0.15)',
        border: `1px solid ${type === 'success' ? 'rgba(20,184,166,0.3)' : 'rgba(244,63,94,0.3)'}`,
        color: type === 'success' ? '#2DD4BF' : '#FB7185',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
      }}
    >
      <Sparkles size={16} />
      {message}
    </motion.div>
  );
}

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [toasts, setToasts] = useState([]);
  const [newItemIds, setNewItemIds] = useState(new Set());
  const [darkMode, setDarkMode] = useState(true);

  // Load from storage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try { setItems(JSON.parse(saved)); }
      catch { setItems(SAMPLE_ITEMS); }
    } else {
      setItems(SAMPLE_ITEMS);
    }
    setTimeout(() => setLoading(false), 800);
  }, []);

  // Save to storage
  useEffect(() => {
    if (typeof window === 'undefined' || loading) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, loading]);

  // Dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('light', !darkMode);
  }, [darkMode]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(t => [...t, { id, message, type }]);
  };

  const handleSubmit = useCallback((form) => {
    const newItem = { ...form, id: `item-${Date.now()}`, createdAt: new Date().toISOString() };
    setItems(prev => [newItem, ...prev]);
    setNewItemIds(prev => new Set([...prev, newItem.id]));
    setTimeout(() => setNewItemIds(prev => { const n = new Set(prev); n.delete(newItem.id); return n; }), 6000);
    setShowForm(false);
    addToast(
      form.category === 'lost'
        ? '🔍 Lost item reported successfully!'
        : '🎉 Found item posted — good karma incoming!',
      'success'
    );
  }, []);

  const handleDelete = useCallback((id) => {
    setItems(prev => prev.filter(i => i.id !== id));
    addToast('Item removed from listings', 'info');
  }, []);

  const filtered = items.filter(item => {
    const matchFilter = filter === 'all' || item.category === filter;
    const q = search.toLowerCase();
    const matchSearch = !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q) || (item.location || '').toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  return (
    <>
      <Head>
        <title>reFound — Find What You Lost. Return What You Found.</title>
        <meta name="description" content="A community platform for lost and found items. Report, search, and claim items near you." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧭</text></svg>" />
      </Head>

      <div className={darkMode ? '' : 'light'}>
        <div className="mesh-bg" />

        <Navbar
          darkMode={darkMode}
          toggleDark={() => setDarkMode(d => !d)}
          onReportClick={() => setShowForm(true)}
          onSearch={setSearch}
          searchQuery={search}
        />

        {/* Hero Section */}
        <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 text-center overflow-hidden pt-20">
          {/* Floating orbs */}
          <div className="orb w-96 h-96" style={{ top: '5%', left: '-10%', background: 'rgba(245,158,11,0.15)' }} />
          <div className="orb w-80 h-80" style={{ bottom: '10%', right: '-8%', background: 'rgba(20,184,166,0.12)', animationDelay: '-3s' }} />
          <div className="orb w-60 h-60" style={{ top: '40%', right: '20%', background: 'rgba(244,63,94,0.08)', animationDelay: '-6s' }} />

          <div className="relative z-10 max-w-4xl mx-auto">
            {/* Pill badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-8"
              style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', color: '#F59E0B' }}
            >
              <Zap size={12} fill="#F59E0B" />
              Community-powered lost & found platform
              <Zap size={12} fill="#F59E0B" />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              className="font-display font-black leading-none mb-6"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 5.5rem)', color: 'var(--text-primary)', letterSpacing: '-0.03em' }}
            >
              Find What You{' '}
              <span className="gradient-text italic">Lost.</span>
              <br />
              Return What You{' '}
              <span className="gradient-text italic">Found.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="text-base sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              A beautiful community platform where people report lost & found items. Powered by QR verification and real-time search.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3"
            >
              <motion.button
                onClick={() => setShowForm(true)}
                className="btn-gold flex items-center gap-2.5 px-8 py-4 rounded-2xl text-base"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                <MapPin size={18} strokeWidth={2.5} />
                Report an Item
              </motion.button>
              <motion.button
                onClick={() => document.getElementById('items')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2.5 px-8 py-4 rounded-2xl text-base font-medium"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-primary)', border: '1px solid var(--border)' }}
                whileHover={{ scale: 1.04, background: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.96 }}
              >
                <Search size={18} />
                Browse Items
              </motion.button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center justify-center gap-6 mt-12 flex-wrap"
            >
              {[
                { icon: Heart, label: 'Community First' },
                { icon: Zap, label: 'Instant Search' },
                { icon: Search, label: 'QR Verification' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                  <Icon size={13} color="#F59E0B" />
                  {label}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
          >
            <ArrowDown size={20} style={{ color: 'var(--text-muted)', opacity: 0.5 }} />
          </motion.div>
        </section>

        {/* Stats Section */}
        <Stats items={items} />

        {/* Items Section */}
        <section id="items" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
          {/* Section header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="font-display text-3xl font-bold"
                style={{ color: 'var(--text-primary)' }}
              >
                Browse Items
              </motion.h2>
              <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                {filtered.length} item{filtered.length !== 1 ? 's' : ''} {filter !== 'all' ? `in "${filter}"` : 'in the community'}
              </p>
            </div>
            <SearchBar value={search} onChange={setSearch} />
          </div>

          {/* Filter tabs */}
          <div className="mb-8">
            <CategoryTabs activeFilter={filter} setFilter={setFilter} />
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <AnimatePresence mode="popLayout">
                {filtered.length === 0 ? (
                  <EmptyState key="empty" filter={filter} onReport={() => setShowForm(true)} />
                ) : (
                  filtered.map(item => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      onDelete={handleDelete}
                      isNew={newItemIds.has(item.id)}
                    />
                  ))
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 sm:px-6 text-center" style={{ borderTop: '1px solid var(--border)' }}>
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #F59E0B, #F97316)' }}>
                <Search size={14} color="#0A0A0F" strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold" style={{ color: 'var(--text-primary)' }}>
                re<span style={{ color: '#F59E0B' }}>Found</span>
              </span>
            </div>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Built with ❤️ for the community · Powered by Next.js & Framer Motion
            </p>
            <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--text-muted)' }}>
              <span>Privacy</span>
              <span>Terms</span>
              <span>Contact</span>
            </div>
          </div>
        </footer>

        {/* FAB */}
        <motion.button
          onClick={() => setShowForm(true)}
          className="btn-gold fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
          style={{ boxShadow: '0 8px 32px rgba(245,158,11,0.5)' }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 1.5, type: 'spring', bounce: 0.5 }}
        >
          <Plus size={24} strokeWidth={2.5} />
        </motion.button>

        {/* Report Form Modal */}
        <AnimatePresence>
          {showForm && (
            <ReportForm onClose={() => setShowForm(false)} onSubmit={handleSubmit} />
          )}
        </AnimatePresence>

        {/* Toasts */}
        <div className="fixed bottom-24 right-6 z-50 flex flex-col gap-2 items-end">
          <AnimatePresence>
            {toasts.map(t => (
              <Toast key={t.id} message={t.message} type={t.type} onClose={() => setToasts(prev => prev.filter(x => x.id !== t.id))} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
