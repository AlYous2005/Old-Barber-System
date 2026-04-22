import { useEffect, useState } from 'react';
import {
  CalendarDays,
  BadgeCheck,
  CircleX,
  UserX,
  CheckCheck,
} from 'lucide-react';

function SummaryCards({ summary, selectedMetric, onSelectMetric }) {
  const [pressedCard, setPressedCard] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateIn(true), 80);
    return () => clearTimeout(timer);
  }, []);

  const cards = [
    {
      key: 'all',
      title: 'مواعيد اليوم',
      value: summary.total,
      icon: CalendarDays,
      gradient: 'linear-gradient(145deg, #b45309 0%, #a34420 48%, #8f3d1f 100%)',
      shadow: '0 16px 32px rgba(120, 60, 28, 0.2)',
    },
    {
      key: 'confirmed',
      title: 'المواعيد المؤكدة',
      value: summary.confirmed,
      icon: BadgeCheck,
      gradient: 'linear-gradient(145deg, #3f7d62 0%, #2d5d48 52%, #264a3a 100%)',
      shadow: '0 16px 32px rgba(32, 72, 56, 0.2)',
    },
    {
      key: 'cancelled',
      title: 'المواعيد الملغية',
      value: summary.cancelled,
      icon: CircleX,
      gradient: 'linear-gradient(145deg, #c45c52 0%, #a8423c 50%, #8f3835 100%)',
      shadow: '0 16px 32px rgba(120, 48, 44, 0.2)',
    },
    {
      key: 'no_show',
      title: 'عدم الحضور',
      value: summary.noShow,
      icon: UserX,
      gradient: 'linear-gradient(145deg, #8b7358 0%, #6f5a48 52%, #5c4a3c 100%)',
      shadow: '0 16px 32px rgba(72, 56, 44, 0.22)',
    },
    {
      key: 'done',
      title: 'المواعيد المنجزة',
      value: summary.done,
      icon: CheckCheck,
      gradient: 'linear-gradient(145deg, #4f7eb8 0%, #3d6a9e 50%, #345a8a 100%)',
      shadow: '0 16px 32px rgba(40, 72, 112, 0.2)',
    },
  ];

  return (
    <section style={styles.summaryGrid}>
      {cards.map((card, index) => {
        const Icon = card.icon;
        const isSelected = selectedMetric === card.key;
        const isPressed = pressedCard === card.key;
        const isHovered = hoveredCard === card.key;

        const finalTransform = isPressed
          ? 'translateY(4px)'
          : isHovered
            ? 'translateY(-4px)'
            : isSelected
              ? 'translateY(-2px)'
              : 'translateY(0)';

        return (
          <button
            key={card.key}
            type="button"
            onClick={() => onSelectMetric(card.key)}
            onMouseDown={() => setPressedCard(card.key)}
            onMouseUp={() => setPressedCard(null)}
            onMouseLeave={() => {
              setPressedCard(null);
              setHoveredCard(null);
            }}
            onMouseEnter={() => setHoveredCard(card.key)}
            onTouchStart={() => setPressedCard(card.key)}
            onTouchEnd={() => setPressedCard(null)}
            style={{
              ...styles.summaryCard,
              background: card.gradient,
              boxShadow: isPressed
                ? '0 4px 10px rgba(0,0,0,0.16)'
                : isHovered
                  ? '0 18px 34px rgba(0,0,0,0.14)'
                  : isSelected
                    ? `0 16px 32px rgba(0,0,0,0.12), ${card.shadow}`
                    : card.shadow,
              transform: animateIn ? finalTransform : 'translateY(24px)',
              opacity: animateIn ? 1 : 0,
              transition:
                'transform 0.45s ease, box-shadow 0.16s ease, outline 0.16s ease, opacity 0.45s ease',
              transitionDelay: `${index * 0.1}s`,
              outline: isSelected ? '3px solid rgba(255,240,220,0.65)' : 'none',
            }}
          >
            <div style={styles.cardTopRow}>
              <span style={styles.cardIconWrap}>
                <Icon size={20} strokeWidth={2.4} />
              </span>

              <span style={styles.cardMiniBadge}>
                {isSelected ? 'محدد' : 'اضغط'}
              </span>
            </div>

            <h3 style={styles.cardTitle}>{card.title}</h3>
            <p style={styles.cardNumber}>{card.value}</p>
          </button>
        );
      })}
    </section>
  );
}

const styles = {
  summaryGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '18px',
    marginBottom: '24px',
  },

  summaryCard: {
    border: 'none',
    borderRadius: '28px',
    padding: '22px',
    textAlign: 'center',
    color: '#ffffff',
    position: 'relative',
    overflow: 'hidden',
    cursor: 'pointer',
    flex: '1 1 220px',
    maxWidth: '240px',
    minWidth: '220px',
  },

  cardTopRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },

  cardIconWrap: {
    width: '42px',
    height: '42px',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
    color: '#ffffff',
  },

  cardMiniBadge: {
    fontSize: '12px',
    fontWeight: 'bold',
    padding: '6px 10px',
    borderRadius: '999px',
    backgroundColor: 'rgba(255,255,255,0.18)',
    color: '#ffffff',
  },

  cardTitle: {
    margin: 0,
    fontSize: '16px',
    color: 'rgba(255,252,248,0.94)',
    fontWeight: 600,
  },

  cardNumber: {
    margin: '14px 0 0 0',
    fontSize: '36px',
    fontWeight: 700,
    color: '#ffffff',
    letterSpacing: '0.5px',
  },
};

export default SummaryCards;