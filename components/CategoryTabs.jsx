import { motion } from 'framer-motion';
import { LayoutGrid, AlertCircle, CheckCircle2, Search, X } from 'lucide-react';

export function CategoryTabs({ activeFilter, setFilter }) {
  const tabs = [
    { id: 'all', label: 'All Items', icon: LayoutGrid },
    { id: 'lost', label: 'Lost', icon: AlertCircle, color: '#F43F5E' },
    { id: 'found', label: 'Found', icon: CheckCircle2, color: '#14B8A6' },
  ];

  return (
    <div className="flex gap-2 p-1 rounded-xl w-fit" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)' }}>
      {tabs.map(tab => (
        <motion.button
          key={tab.id}
          onClick={() => setFilter(tab.id)}
          className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeFilter === tab.id ? 'tab-active' : 'hover:bg-white/5'
          }`}
          style={{ color: activeFilter === tab.id ? (tab.color || '#F59E0B') : 'var(--text-muted)', border: '1px solid transparent' }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          {activeFilter === tab.id && (
            <motion.div
              layoutId="tabIndicator"
              className="absolute inset-0 rounded-lg"
              style={{ background: tab.color ? `${tab.color}15` : 'rgba(245,158,11,0.12)', border: `1px solid ${tab.color ? `${tab.color}30` : 'rgba(245,158,11,0.3)'}` }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
            />
          )}
          <tab.icon size={15} strokeWidth={2} color={activeFilter === tab.id ? (tab.color || '#F59E0B') : undefined} />
          <span className="relative z-10">{tab.label}</span>
        </motion.button>
      ))}
    </div>
  );
}

export function SearchBar({ value, onChange }) {
  return (
    <motion.div
      className="relative flex-1 max-w-sm"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-muted)' }} />
      <input
        type="text"
        placeholder="Search by name, description..."
        value={value}
        onChange={e => onChange(e.target.value)}
        className="input-premium w-full pl-10 pr-10 py-2.5 rounded-xl text-sm"
      />
      {value && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-white/10 transition-all"
          style={{ color: 'var(--text-muted)' }}
        >
          <X size={14} />
        </motion.button>
      )}
    </motion.div>
  );
}
