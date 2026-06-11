import React from 'react';
import { RefreshCw, Play, TrendingUp, TrendingDown, HelpCircle, Terminal } from 'lucide-react';
import { playClick } from '../utils/sound';

export default function MarketSimulator({ simMode, onSimChange }) {
  
  const modes = [
    {
      id: 'normal',
      name: 'Stable Core',
      icon: RefreshCw,
      color: 'var(--color-blue)',
      bg: 'rgba(59, 130, 246, 0.12)',
      border: 'var(--border-neon-blue)',
      description: 'Standard baseline values. Moderate returns (8%), normal activity levels.'
    },
    {
      id: 'bull',
      name: 'Bull Rally',
      icon: TrendingUp,
      color: 'var(--color-green)',
      bg: 'rgba(34, 197, 94, 0.12)',
      border: 'var(--border-neon-green)',
      description: 'Liquidity surges (+15%). Higher stock returns (+25%), AI indicators tag OPPORTUNITIES.'
    },
    {
      id: 'bear',
      name: 'Bear Wave',
      icon: TrendingDown,
      color: 'var(--color-gold)',
      bg: 'rgba(245, 158, 11, 0.12)',
      border: 'rgba(245, 158, 11, 0.4)',
      description: 'Capital draws down (-12%). High volatility. AI marks risk warnings and suggests hedging.'
    },
    {
      id: 'crash',
      name: 'Flash Crash',
      icon: Play,
      color: 'var(--color-red)',
      bg: 'rgba(239, 68, 68, 0.12)',
      border: 'rgba(239, 68, 68, 0.4)',
      description: 'Severe liquidation panic (-25%). AI flags critical alerts. Sound alarms triggered.'
    }
  ];

  const activeModeDetails = modes.find(m => m.id === simMode) || modes[0];

  return (
    <div className="glass-card" style={{ padding: '1.5rem', width: '100%' }}>
      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
        <Terminal size={18} style={{ color: 'var(--color-gold)' }} />
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>
          Market Simulation Center
        </h3>
      </div>

      <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginBottom: '1.25rem', lineHeight: '1.3' }}>
        Trigger real-time economic adjustments to see the charts, counters, indicators, and AI auditor respond dynamically.
      </p>

      {/* Simulator modes list */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', marginBottom: '1.25rem' }}>
        {modes.map((mode) => {
          const IconComponent = mode.icon;
          const isActive = simMode === mode.id;

          return (
            <button
              key={mode.id}
              onClick={() => onSimChange(mode.id)}
              style={{
                background: isActive ? mode.bg : 'rgba(15, 23, 42, 0.45)',
                border: `1px solid ${isActive ? mode.color : 'var(--border-glass)'}`,
                color: isActive ? '#fff' : 'var(--color-text-secondary)',
                borderRadius: '12px',
                padding: '0.75rem',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                boxShadow: isActive ? `0 0 15px rgba(${mode.id === 'normal' ? '59,130,246' : mode.id === 'bull' ? '34,197,94' : mode.id === 'bear' ? '245,158,11' : '239,68,68'}, 0.2)` : 'none',
              }}
              className="simulator-btn"
            >
              <div style={{
                color: isActive ? mode.color : 'var(--color-text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <IconComponent size={18} style={{ transform: mode.id === 'crash' ? 'rotate(90deg)' : 'none' }} />
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: isActive ? 700 : 500 }}>{mode.name}</span>
            </button>
          );
        })}
      </div>

      {/* Mode Details Description Box */}
      <div style={{
        background: 'rgba(15, 23, 42, 0.35)',
        border: `1px solid ${activeModeDetails.color}33`,
        borderRadius: '8px',
        padding: '0.75rem 1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.65rem', fontWeight: 700, color: activeModeDetails.color, textTransform: 'uppercase', marginBottom: '4px' }}>
          <span>Simulation Mode Impact</span>
        </div>
        <p style={{ fontSize: '0.72rem', color: 'var(--color-text-primary)', lineHeight: '1.35' }}>
          {activeModeDetails.description}
        </p>
      </div>

    </div>
  );
}
