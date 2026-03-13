import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, AlertCircle, CheckCircle2, MapPin, Calendar, FileText, Tag, ImageIcon } from 'lucide-react';

export default function ReportForm({ onClose, onSubmit }) {
  const [form, setForm] = useState({ name: '', description: '', date: '', category: 'lost', location: '', image: null });
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Item name is required';
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.date) e.date = 'Date is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleImageFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
      setForm(f => ({ ...f, image: e.target.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleImageFile(e.dataTransfer.files[0]);
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit(form);
  };

  const Field = ({ label, icon: Icon, error, children }) => (
    <div>
      <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
        <Icon size={12} />
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs mt-1 flex items-center gap-1"
            style={{ color: '#F43F5E' }}
          >
            <AlertCircle size={11} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
        className="glass-card rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 pb-4"
          style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)' }}>
          <div>
            <h2 className="font-display font-bold text-xl" style={{ color: 'var(--text-primary)' }}>
              Report an Item
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Help reunite lost items with their owners
            </p>
          </div>
          <motion.button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-white/10 transition-all"
            style={{ color: 'var(--text-muted)' }}
            whileHover={{ rotate: 90, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <X size={20} />
          </motion.button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-5">
          {/* Category selector */}
          <div>
            <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
              <Tag size={12} />
              Category
            </label>
            <div className="grid grid-cols-2 gap-3">
              {['lost', 'found'].map(cat => (
                <motion.button
                  key={cat}
                  onClick={() => setForm(f => ({ ...f, category: cat }))}
                  className="flex items-center justify-center gap-2.5 py-3 rounded-xl font-semibold text-sm transition-all"
                  animate={{
                    background: form.category === cat
                      ? cat === 'lost' ? 'rgba(244,63,94,0.15)' : 'rgba(20,184,166,0.15)'
                      : 'rgba(255,255,255,0.04)',
                    borderColor: form.category === cat
                      ? cat === 'lost' ? 'rgba(244,63,94,0.4)' : 'rgba(20,184,166,0.4)'
                      : 'rgba(255,255,255,0.08)',
                    color: form.category === cat
                      ? cat === 'lost' ? '#FB7185' : '#2DD4BF'
                      : 'var(--text-muted)',
                  }}
                  style={{ border: '1px solid' }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {cat === 'lost'
                    ? <AlertCircle size={16} />
                    : <CheckCircle2 size={16} />
                  }
                  {cat === 'lost' ? 'I Lost It' : 'I Found It'}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Item name */}
          <Field label="Item Name" icon={Tag} error={errors.name}>
            <input
              type="text"
              placeholder="e.g. Blue leather wallet"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              className={`input-premium w-full px-4 py-3 rounded-xl text-sm ${errors.name ? 'border-red-500/50' : ''}`}
            />
          </Field>

          {/* Description */}
          <Field label="Description" icon={FileText} error={errors.description}>
            <textarea
              placeholder="Describe the item in detail — color, brand, unique marks..."
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              rows={3}
              className={`input-premium w-full px-4 py-3 rounded-xl text-sm resize-none ${errors.description ? 'border-red-500/50' : ''}`}
            />
          </Field>

          {/* Date & Location row */}
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date" icon={Calendar} error={errors.date}>
              <input
                type="date"
                value={form.date}
                onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                className={`input-premium w-full px-3 py-3 rounded-xl text-sm ${errors.date ? 'border-red-500/50' : ''}`}
              />
            </Field>
            <Field label="Location" icon={MapPin}>
              <input
                type="text"
                placeholder="e.g. Central Park"
                value={form.location}
                onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                className="input-premium w-full px-3 py-3 rounded-xl text-sm"
              />
            </Field>
          </div>

          {/* Image upload */}
          <div>
            <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
              <ImageIcon size={12} />
              Photo (Optional)
            </label>
            <motion.div
              onClick={() => fileRef.current?.click()}
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              animate={{
                borderColor: dragging ? 'rgba(245,158,11,0.6)' : preview ? 'rgba(20,184,166,0.4)' : 'rgba(255,255,255,0.1)',
                background: dragging ? 'rgba(245,158,11,0.06)' : 'rgba(255,255,255,0.02)',
              }}
              className="relative rounded-xl border-2 border-dashed cursor-pointer overflow-hidden transition-all"
              style={{ minHeight: preview ? 160 : 100 }}
              whileHover={{ borderColor: 'rgba(245,158,11,0.4)' }}
            >
              {preview ? (
                <div className="relative">
                  <img src={preview} alt="Preview" className="w-full h-40 object-cover rounded-xl" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                    <span className="text-white text-sm font-medium">Change Photo</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 py-6">
                  <Upload size={24} style={{ color: 'var(--text-muted)' }} />
                  <div className="text-center">
                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {dragging ? 'Drop it here!' : 'Upload a photo'}
                    </p>
                    <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                      Drag & drop or click to browse
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={e => handleImageFile(e.target.files[0])}
            />
          </div>

          {/* Submit */}
          <motion.button
            onClick={handleSubmit}
            className="btn-gold w-full py-3.5 rounded-xl text-sm flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            {form.category === 'lost'
              ? <AlertCircle size={16} strokeWidth={2.5} />
              : <CheckCircle2 size={16} strokeWidth={2.5} />
            }
            {form.category === 'lost' ? 'Report Lost Item' : 'Report Found Item'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
