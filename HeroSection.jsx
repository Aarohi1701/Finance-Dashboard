import React from 'react';
import { Wallet, TrendingUp, ArrowDownCircle, BarChart3, Sparkles } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import use3dTilt from '../hooks/use3dTilt';
import { playHover } from '../utils/sound';

function HeroCard({ title, amountVal, currencyDetails, subtext, icon: Icon, color, glowClass }) {
  const tiltProps = use3dTilt(12);

  return (
    <div
      className={`glass-card ${glowClass}`}
      onMouseMove={(e) => {
        tiltProps.onMouseMove(e);
        if (Math.random() < 0.05) playHover(); // Subtle hover trigger bleep
      }}
      onMouseLeave={tiltProps.onMouseLeave}
      style={{
        ...tiltProps.style,
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: '130px',
        cursor: 'pointer',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {title}
        </span>
        <div style={{
          padding: '0.4rem',
          borderRadius: '10px',
          background: `rgba(${color}, 0.1)`,
          border: `1px solid rgba(${color}, 0.25)`,
          color: `rgb(${color})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 0 10px rgba(${color}, 0.15)`
        }}>
          <Icon size={18} />
        </div>
      </div>

      <div>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '1.6rem',
          color: 'var(--color-text-primary)',
          letterSpacing: '-0.02em',
          margin: 0,
        }}>
          {title === 'Profit Growth' ? (
            <AnimatedCounter value={amountVal} suffix="%" decimals={1} />
          ) : (
            <AnimatedCounter
              value={currencyDetails.value}
              prefix={currencyDetails.symbol}
              decimals={currencyDetails.decimals}
            />
          )}
        </h2>
        <span style={{
          fontSize: '0.75rem',
          fontWeight: 500,
          color: subtext.startsWith('-') || subtext.includes('loss') ? 'var(--color-red)' : 'var(--color-green)',
          display: 'flex',
          alignItems: 'center',
          gap: '2px',
          marginTop: '0.25rem',
        }}>
          {subtext}
        </span>
      </div>
    </div>
  );
}

export default function HeroSection({ simData, getCurrencyDetails }) {
  const cards = [
    {
      title: 'Total Balance',
      amountVal: simData.totalBalance,
      subtext: '+8.4% this month',
      icon: Wallet,
      color: '59, 130, 246', // RGB values for flexible styling
      glowClass: 'glow-border-blue',
    },
    {
      title: 'Monthly Revenue',
      amountVal: simData.monthlyRevenue,
      subtext: '+12.3% vs last month',
      icon: TrendingUp,
      color: '34, 197, 94',
      glowClass: 'glow-border-green',
    },
    {
      title: 'Expenses',
      amountVal: simData.expenses,
      subtext: '-3.2% optimization',
      icon: ArrowDownCircle,
      color: '239, 68, 68',
      glowClass: 'glow-border-red',
    },
    {
      title: 'Profit Growth',
      amountVal: simData.profitGrowth,
      subtext: '+2.1% YoY increase',
      icon: BarChart3,
      color: '139, 92, 246',
      glowClass: 'glow-border-purple',
    },
    {
      title: 'Investment Returns',
      amountVal: simData.investmentReturns,
      subtext: '+15.6% portfolio yield',
      icon: Sparkles,
      color: '245, 158, 11',
      glowClass: 'glow-border-gold',
    },
  ];

  return (
    <section style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: '1.25rem',
      width: '100%',
    }}>
      {cards.map((card, idx) => (
        <HeroCard
          key={card.title}
          title={card.title}
          amountVal={card.amountVal}
          currencyDetails={getCurrencyDetails(card.amountVal)}
          subtext={card.subtext}
          icon={card.icon}
          color={card.color}
          glowClass={card.glowClass}
        />
      ))}
    </section>
  );
}
