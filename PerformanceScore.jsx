import React, { useState } from 'react';
import { ShieldCheck, Award, Plus, Check } from 'lucide-react';
import { playClick, playSuccess } from '../utils/sound';

export default function PerformanceScore({ healthScore, onTriggerCelebration }) {
  // Goals State
  const [goals, setGoals] = useState([
    { id: 'g1', name: 'Emergency Cap', current: 8500, target: 10000, color: 'var(--color-gold)' },
    { id: 'g2', name: 'Tesla Fund', current: 28500, target: 30000, color: 'var(--color-blue)' },
    { id: 'g3', name: 'Crypto Staking', current: 4500, target: 10000, color: 'var(--color-purple)' },
  ]);

  // Handle funding a goal
  const handleFundGoal = (id) => {
    playClick();

    setGoals((prevGoals) =>
      prevGoals.map((g) => {
        if (g.id === id) {
          const addAmount = g.id === 'g2' ? 1500 : 1000;
          const nextVal = Math.min(g.current + addAmount, g.target);
          
          // Trigger celebration if reached 100% just now
          if (nextVal >= g.target && g.current < g.target) {
            setTimeout(() => {
              onTriggerCelebration(`${g.name} fully achieved! Target of $${g.target.toLocaleString()} reached.`);
            }, 100);
          }
          return { ...g, current: nextVal };
        }
        return g;
      })
    );
  };

  // Health Score color mapping
  const getScoreColor = () => {
    if (healthScore >= 780) return 'var(--color-green)';
    if (healthScore >= 700) return 'var(--color-gold)';
    return 'var(--color-red)';
  };

  const getScoreRating = () => {
    if (healthScore >= 780) return 'Excellent';
    if (healthScore >= 700) return 'Stable';
    return 'Audited Warning';
  };

  const scoreColor = getScoreColor();
  const scoreRating = getScoreRating();

  // SVG Gauge details: radius=40, circumference = 2 * PI * r = 251.2
  const strokeOffset = 251.2 - (251.2 * healthScore) / 850;

  return (
    <div className="glass-card" style={{ padding: '1.5rem', width: '100%' }}>
      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <ShieldCheck size={18} style={{ color: 'var(--color-blue)' }} />
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>
          Security & Performance Score
        </h3>
      </div>

      {/* Grid: Dial Left, Labels Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
        
        {/* SVG Circular dial meter */}
        <div style={{ position: 'relative', width: '110px', height: '110px', flexShrink: 0 }}>
          <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
            {/* Background Arc */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="8"
            />
            {/* Active Glow Arc */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              stroke={scoreColor}
              strokeWidth="8"
              strokeDasharray="251.2"
              strokeDashoffset={strokeOffset}
              strokeLinecap="round"
              style={{
                transition: 'stroke-dashoffset 1s ease-in-out, stroke 1s ease',
                filter: `drop-shadow(0 0 4px ${scoreColor})`,
              }}
            />
          </svg>

          {/* Central score display text */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.4rem',
              fontWeight: 800,
              color: '#fff',
              lineHeight: 1,
            }}>{healthScore}</span>
            <span style={{
              fontSize: '0.55rem',
              color: 'var(--color-text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginTop: '2px',
            }}>Out of 850</span>
          </div>
        </div>

        {/* Audit Rating Details */}
        <div>
          <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            System Audit Assessment
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: 800, color: scoreColor, marginTop: '2px', fontFamily: 'var(--font-display)' }}>
            {scoreRating}
          </div>
          <p style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', marginTop: '4px', lineHeight: '1.3' }}>
            Calculated from debt ratio, cash reserve buffers, and market volatility shields.
          </p>
        </div>

      </div>

      {/* Goal Tracking Section */}
      <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '1.25rem' }}>
        <h4 style={{
          fontSize: '0.7rem',
          fontWeight: 700,
          color: 'var(--color-text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          marginBottom: '0.75rem',
          display: 'flex',
          justifyContent: 'space-between',
        }}>
          <span>Active Goal Targets</span>
          <span style={{ color: 'var(--color-blue)' }}>Click + to Fund</span>
        </h4>

        {/* Goals Progress Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {goals.map((goal) => {
            const percent = Math.round((goal.current / goal.target) * 100);
            const isCompleted = goal.current >= goal.target;

            return (
              <div key={goal.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                  <span style={{ color: '#fff', fontWeight: 600 }}>{goal.name}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.7rem' }}>
                      ${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}
                    </span>
                    <span style={{ color: goal.color, fontWeight: 700 }}>{percent}%</span>
                  </div>
                </div>

                {/* Bar and Fund Button wrapper */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  {/* Progress track */}
                  <div style={{
                    flex: 1,
                    height: '8px',
                    background: 'rgba(15, 23, 42, 0.5)',
                    border: '1px solid var(--border-glass)',
                    borderRadius: '4px',
                    overflow: 'hidden',
                  }}>
                    <div style={{
                      width: `${percent}%`,
                      height: '100%',
                      background: goal.color,
                      boxShadow: `0 0 8px ${goal.color}`,
                      borderRadius: '4px',
                      transition: 'width 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.1)',
                    }} />
                  </div>

                  {/* Fund Plus Button */}
                  <button
                    onClick={() => handleFundGoal(goal.id)}
                    disabled={isCompleted}
                    style={{
                      background: isCompleted ? 'rgba(34,197,94,0.1)' : 'rgba(59,130,246,0.12)',
                      border: `1px solid ${isCompleted ? 'var(--color-green)' : 'rgba(59,130,246,0.25)'}`,
                      color: isCompleted ? 'var(--color-green)' : 'var(--color-blue)',
                      width: '22px',
                      height: '22px',
                      borderRadius: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: isCompleted ? 'default' : 'pointer',
                      transition: 'all 0.3s ease',
                      flexShrink: 0,
                    }}
                    title={isCompleted ? 'Goal fully funded!' : 'Add funds'}
                  >
                    {isCompleted ? <Check size={10} strokeWidth={3} /> : <Plus size={10} strokeWidth={3} />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
