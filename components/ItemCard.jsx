import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, QrCode, Trash2, X, AlertCircle, CheckCircle2, MapPin, Tag } from 'lucide-react';

export default function ItemCard({ item, onDelete, isNew }) {
  const [showQR, setShowQR] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState(null);
  const canvasRef = useRef(null);

  const isLost = item.category === 'lost';

  const generateQR = async () => {
    setShowQR(true);
    if (!qrDataUrl) {
      try {
        const QRCode = (await import('qrcode')).default;
        const claimUrl = `${typeof window !== 'undefined' ? window.location.origin : 'https://refound.app'}/claim/${item.id}`;
        const url = await QRCode.toDataURL(claimUrl, {
          width: 200,
          margin: 2,
          color: { dark: '#0A0A0F', light: '#F5F4EF' },
          errorCorrectionLevel: 'H',
        });
        setQrDataUrl(url);
      } catch (e) {
        console.error('QR error', e);
      }
    }
  };

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch { return dateStr; }
  };

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9, y: -10 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className={`glass-card rounded-2xl overflow-hidden flex flex-col group animated-border ${isNew ? 'new-pulse' : ''}`}
      >
        {/* Image */}
        <div className="relative h-44 overflow-hidden flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.06))' }}>
          {item.image ? (
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3"
              style={{ background: `linear-gradient(135deg, ${isLost ? 'rgba(244,63,94,0.06)' : 'rgba(20,184,166,0.06)'}, rgba(255,255,255,0.02))` }}>
              {isLost
                ? <AlertCircle size={36} color="rgba(244,63,94,0.4)" strokeWidth={1.5} />
                : <CheckCircle2 size={36} color="rgba(20,184,166,0.4)" strokeWidth={1.5} />
              }
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>No image provided</span>
            </div>
          )}

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Category badge */}
          <div className={`absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${isLost ? 'badge-lost' : 'badge-found'}`}>
            {isLost ? <AlertCircle size={11} strokeWidth={2.5} /> : <CheckCircle2 size={11} strokeWidth={2.5} />}
            {isLost ? 'LOST' : 'FOUND'}
          </div>

          {/* Actions on hover */}
          <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
            <motion.button
              onClick={generateQR}
              className="w-8 h-8 rounded-lg flex items-center justify-center backdrop-blur-sm"
              style={{ background: 'rgba(245,158,11,0.9)', color: '#0A0A0F' }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Generate QR Code"
            >
              <QrCode size={14} />
            </motion.button>
            <motion.button
              onClick={() => onDelete(item.id)}
              className="w-8 h-8 rounded-lg flex items-center justify-center backdrop-blur-sm"
              style={{ background: 'rgba(244,63,94,0.9)', color: 'white' }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Delete item"
            >
              <Trash2 size={14} />
            </motion.button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1 gap-3">
          <div>
            <h3 className="font-display font-bold text-lg leading-tight mb-1 line-clamp-1" style={{ color: 'var(--text-primary)' }}>
              {item.name}
            </h3>
            <p className="text-sm line-clamp-2 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {item.description}
            </p>
          </div>

          <div className="flex items-center justify-between mt-auto pt-3" style={{ borderTop: '1px solid var(--border)' }}>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              <Calendar size={12} strokeWidth={2} />
              {formatDate(item.date)}
            </div>
            {item.location && (
              <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                <MapPin size={11} />
                <span className="max-w-[100px] truncate">{item.location}</span>
              </div>
            )}
            <motion.button
              onClick={generateQR}
              className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg font-medium"
              style={{ background: 'rgba(245,158,11,0.1)', color: '#F59E0B', border: '1px solid rgba(245,158,11,0.2)' }}
              whileHover={{ scale: 1.05, background: 'rgba(245,158,11,0.2)' }}
              whileTap={{ scale: 0.95 }}
            >
              <QrCode size={12} />
              Claim
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* QR Code Modal */}
      <AnimatePresence>
        {showQR && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowQR(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 10 }}
              transition={{ type: 'spring', bounce: 0.3, duration: 0.4 }}
              className="glass-card rounded-2xl p-6 max-w-sm w-full text-center"
              style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <QrCode size={20} color="#F59E0B" />
                  <h3 className="font-display font-bold text-lg" style={{ color: 'var(--text-primary)' }}>Claim QR Code</h3>
                </div>
                <button onClick={() => setShowQR(false)} className="p-1.5 rounded-lg hover:bg-white/10 transition-all" style={{ color: 'var(--text-muted)' }}>
                  <X size={18} />
                </button>
              </div>

              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-5 ${isLost ? 'badge-lost' : 'badge-found'}`}>
                {isLost ? <AlertCircle size={12} /> : <CheckCircle2 size={12} />}
                {item.name}
              </div>

              <div className="flex justify-center mb-5">
                {qrDataUrl ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-3 rounded-2xl"
                    style={{ background: '#F5F4EF', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
                  >
                    <img src={qrDataUrl} alt="QR Code" className="w-44 h-44 rounded-xl" />
                  </motion.div>
                ) : (
                  <div className="w-44 h-44 rounded-2xl skeleton" />
                )}
              </div>

              <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Scan this QR code to verify your claim for <strong style={{ color: 'var(--text-primary)' }}>{item.name}</strong>. The owner will be notified instantly.
              </p>

              <div className="flex gap-2">
                {qrDataUrl && (
                  <a
                    href={qrDataUrl}
                    download={`claim-${item.id}.png`}
                    className="flex-1 btn-gold flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm"
                  >
                    Download QR
                  </a>
                )}
                <button
                  onClick={() => setShowQR(false)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-medium"
                  style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
