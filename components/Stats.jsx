import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, AlertCircle, CheckCircle2, FileText } from 'lucide-react';

function Counter({ end, duration = 1500 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let startTime;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration]);

  return <span ref={ref} className="counter-value">{count}</span>;
}

export default function Stats({ items }) {
  const lost = items.filter(i => i.category === 'lost').length;
  const found = items.filter(i => i.category === 'found').length;
  const total = items.length;

  const stats = [
    {
      label: 'Total Lost',
      value: lost,
      icon: AlertCircle,
      color: '#F43F5E',
      glow: 'rgba(244,63,94,0.2)',
      bg: 'rgba(244,63,94,0.08)',
      border: 'rgba(244,63,94,0.2)',
      desc: 'Items reported missing',
    },
    {
      label: 'Total Found',
      value: found,
      icon: CheckCircle2,
      color: '#14B8A6',
      glow: 'rgba(20,184,166,0.2)',
      bg: 'rgba(20,184,166,0.08)',
      border: 'rgba(20,184,166,0.2)',
      desc: 'Items waiting to be claimed',
    },
    {
      label: 'Total Reports',
      value: total,
      icon: FileText,
      color: '#F59E0B',
      glow: 'rgba(245,158,11,0.2)',
      bg: 'rgba(245,158,11,0.08)',
      border: 'rgba(245,158,11,0.2)',
      desc: 'Community submissions',
    },
    {
      label: 'Recovery Rate',
      value: total > 0 ? Math.round((found / (total || 1)) * 100) : 0,
      suffix: '%',
      icon: TrendingUp,
      color: '#A78BFA',
      glow: 'rgba(167,139,250,0.2)',
      bg: 'rgba(167,139,250,0.08)',
      border: 'rgba(167,139,250,0.2)',
      desc: 'Found vs total items',
    },
  ];

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } },
  };

  return (
    <section id="stats" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-4"
          style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', color: '#F59E0B' }}>
          <TrendingUp size={12} />
          LIVE STATISTICS
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
          Community Impact
        </h2>
        <p className="text-sm sm:text-base max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
          Real-time data from our growing community of helpers
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            variants={item}
            className="glass-card rounded-2xl p-6 text-center cursor-default group animated-border"
            style={{
              background: `linear-gradient(135deg, ${stat.bg}, rgba(255,255,255,0.02))`,
              borderColor: stat.border,
            }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
              style={{ background: stat.bg, border: `1px solid ${stat.border}`, boxShadow: `0 0 20px ${stat.glow}` }}>
              <stat.icon size={22} color={stat.color} strokeWidth={1.8} />
            </div>
            <div className="font-display text-4xl font-black mb-1" style={{ color: stat.color }}>
              <Counter end={stat.value} />
              {stat.suffix || ''}
            </div>
            <div className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
              {stat.label}
            </div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {stat.desc}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
