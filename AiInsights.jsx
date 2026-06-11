import React, { useState } from 'react';
import { Cpu, AlertTriangle, Lightbulb, TrendingUp, HelpCircle } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import { playClick } from '../utils/sound';

export default function AiInsights({ simMode, getCurrencyDetails }) {
  const [saveTarget, setSaveTarget] = useState(1200);

  // Dynamic values depending on simulation mode
  const getSimParameters = () => {
    let statusText = 'System Green. Portfolio Balanced.';
    let statusColor = 'var(--color-green)';
    let yieldMultiplier = 1.08; // 8% normal return
    let alertText = 'Standard cash allocations optimal.';
    let alertTag = 'Operational';
    let alertTagColor = 'rgba(59, 130, 246, 0.15)';
    let alertTextColor = 'var(--color-blue)';
    
    const insightsList = [
      {
        icon: Lightbulb,
        text: 'Unused subscription billing found (CreativeSuite, $54.99/mo). Suggest cancelling.',
        tag: 'Efficiency',
        tagBg: 'rgba(139, 92, 246, 0.15)',
        tagColor: 'var(--color-purple)'
      },
      {
        icon: TrendingUp,
        text: 'Compound interest curve peaks in month 8. Keep savings above $1,000/mo.',
        tag: 'Wealth Strategy',
        tagBg: 'rgba(245, 158, 11, 0.15)',
        tagColor: 'var(--color-gold)'
      }
    ];

    if (simMode === 'bull') {
      statusText = 'Super-Cycle Detected. Markets Bullish.';
      statusColor = 'var(--color-green)';
      yieldMultiplier = 1.16; // 16% bull market returns
      alertText = 'Crypto staking yield surged +25%. Higher rewards active.';
      alertTag = 'Opportunity';
      alertTagColor = 'rgba(34, 197, 94, 0.15)';
      alertTextColor = 'var(--color-green)';
      insightsList.unshift({
        icon: Cpu,
        text: 'Reallocate 8% idle cash to Ethereum-Node staking for immediate 6.4% APR.',
        tag: 'Yield Booster',
        tagBg: 'rgba(34, 197, 94, 0.15)',
        tagColor: 'var(--color-green)'
      });
    } else if (simMode === 'bear') {
      statusText = 'Market Correction. Asset Volatility.';
      statusColor = 'var(--color-gold)';
      yieldMultiplier = 1.02; // 2% low yields
      alertText = 'Growth stocks show increased drawdown velocity.';
      alertTag = 'Risk Watch';
      alertTagColor = 'rgba(245, 158, 11, 0.15)';
      alertTextColor = 'var(--color-gold)';
      insightsList.unshift({
        icon: AlertTriangle,
        text: 'Tech holdings exposure exceeds standard deviations. Rebalance 10% to short Treasury bonds.',
        tag: 'Hedging',
        tagBg: 'rgba(245, 158, 11, 0.15)',
        tagColor: 'var(--color-gold)'
      });
    } else if (simMode === 'crash') {
      statusText = 'LIQUIDATION SHOCK. Market Downtrend.';
      statusColor = 'var(--color-red)';
      yieldMultiplier = 0.88; // -12% negative returns
      alertText = 'Urgent: Margin call triggers active on speculative assets.';
      alertTag = 'HIGH ALERTS';
      alertTagColor = 'rgba(239, 68, 68, 0.15)';
      alertTextColor = 'var(--color-red)';
      insightsList.unshift({
        icon: AlertTriangle,
        text: 'Immediate risk threshold breached on leveraged positions. Deposit buffer or liquidate.',
        tag: 'Margin Call',
        tagBg: 'rgba(239, 68, 68, 0.25)',
        tagColor: 'var(--color-red)'
      });
    }

    return { statusText, statusColor, yieldMultiplier, alertText, alertTag, alertTagColor, alertTextColor, insightsList };
  };

  const params = getSimParameters();

  // Calculate savings forecast: target * 12 * interest
  const projectedSavingsVal = saveTarget * 12 * params.yieldMultiplier;
  const currencyParams = getCurrencyDetails(projectedSavingsVal);

  return (
    <div className="glass-card" style={{
      padding: '1.5rem',
      width: '100%',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Laser Holographic scan line overlay */}
      <div style={{
        position: 'absolute',
        left: 0,
        right: 0,
        height: '2px',
        background: 'linear-gradient(to right, transparent, rgba(59, 130, 246, 0.35), transparent)',
        boxShadow: '0 0 8px rgba(59, 130, 246, 0.8)',
        zIndex: 5,
        animation: 'scanner-line 8s linear infinite',
      }} />

      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Cpu size={18} style={{ color: 'var(--color-purple)' }} />
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>
            Autonomous AI Auditor
          </h3>
        </div>
        
        {/* Connection status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.65rem', color: params.statusColor, fontWeight: 700 }}>
          <div style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: params.statusColor,
            boxShadow: `0 0 8px ${params.statusColor}`,
          }} className="pulse-ring-anim" />
          <span>LIVE FEEDS</span>
        </div>
      </div>

      {/* Futuristic Holographic Assistant Graphic card */}
      <div style={{
        background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.08) 0%, transparent 70%)',
        border: '1px solid rgba(139, 92, 246, 0.15)',
        borderRadius: '12px',
        padding: '1rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '1.25rem',
        position: 'relative',
      }}>
        
        {/* Holographic 3D Rotating Avatar Orb */}
        <div style={{
          position: 'relative',
          width: '50px',
          height: '50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          {/* Outer Ring */}
          <div style={{
            position: 'absolute',
            border: '2px dashed var(--color-purple)',
            borderRadius: '50%',
            width: '100%',
            height: '100%',
            boxShadow: 'var(--glow-purple)',
          }} className="spin-slow-anim" />
          
          {/* Inner pulsating core */}
          <div style={{
            position: 'absolute',
            background: 'var(--color-blue)',
            borderRadius: '50%',
            width: '26px',
            height: '26px',
            boxShadow: 'var(--glow-blue)',
            opacity: 0.8,
          }} className="pulse-ring-anim" />

          {/* Central AI node */}
          <div style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            background: '#fff',
            zIndex: 2,
            boxShadow: '0 0 10px #fff',
          }} />
        </div>

        {/* AI status banner text */}
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#fff' }}>{params.statusText}</div>
          <div style={{ fontSize: '0.65rem', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
            Risk threshold scanning model active. Accuracy: 99.84%
          </div>
        </div>
      </div>

      {/* Real-time Alerts feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
        
        {/* Main interactive alert card */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.35)',
          borderLeft: `3px solid ${params.alertTextColor}`,
          padding: '0.75rem',
          borderRadius: '4px 8px 8px 4px',
          fontSize: '0.75rem',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <span style={{ fontSize: '0.65rem', fontWeight: 700, color: params.alertTextColor, textTransform: 'uppercase' }}>
              Anomaly Feed
            </span>
            <span style={{
              background: params.alertTagColor,
              color: params.alertTextColor,
              fontSize: '0.6rem',
              padding: '1px 6px',
              borderRadius: '4px',
              fontWeight: 700,
            }}>
              {params.alertTag}
            </span>
          </div>
          <p style={{ color: 'var(--color-text-primary)', lineHeight: '1.3' }}>{params.alertText}</p>
        </div>

        {/* Dynamic Recommendations List */}
        {params.insightsList.map((ins, idx) => {
          const IconComponent = ins.icon;
          return (
            <div key={idx} style={{
              display: 'flex',
              gap: '0.75rem',
              fontSize: '0.72rem',
              lineHeight: '1.35',
              borderBottom: idx !== params.insightsList.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none',
              paddingBottom: idx !== params.insightsList.length - 1 ? '0.6rem' : '0',
            }}>
              <div style={{ color: ins.tagColor, flexShrink: 0 }}>
                <IconComponent size={14} style={{ marginTop: '2px' }} />
              </div>
              <div>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                  {ins.text}
                </p>
                <span style={{
                  display: 'inline-block',
                  background: ins.tagBg,
                  color: ins.tagColor,
                  fontSize: '0.55rem',
                  fontWeight: 700,
                  padding: '1px 5px',
                  borderRadius: '3px',
                  marginTop: '4px',
                }}>
                  {ins.tag}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Savings Forecaster Module */}
      <div style={{
        borderTop: '1px solid var(--border-glass)',
        paddingTop: '1.25rem',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Savings Forecaster
          </span>
          <span style={{
            fontSize: '0.75rem',
            color: 'var(--color-purple)',
            fontWeight: 700,
            background: 'rgba(139, 92, 246, 0.1)',
            padding: '2px 8px',
            borderRadius: '4px',
          }}>
            Yield: {Math.round((params.yieldMultiplier - 1) * 100)}%
          </span>
        </div>

        {/* Input slider */}
        <div style={{ margin: '0.75rem 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '4px', fontWeight: 500 }}>
            <span>Monthly Rate:</span>
            <span style={{ color: 'var(--color-blue)', fontWeight: 700 }}>
              ${saveTarget.toLocaleString()} / mo
            </span>
          </div>
          <input
            type="range"
            min="100"
            max="5000"
            step="100"
            value={saveTarget}
            onChange={(e) => {
              playClick();
              setSaveTarget(Number(e.target.value));
            }}
            style={{
              width: '100%',
              accentColor: 'var(--color-purple)',
              background: 'rgba(15, 23, 42, 0.5)',
              height: '6px',
              borderRadius: '3px',
              outline: 'none',
              cursor: 'pointer',
            }}
          />
        </div>

        {/* Calculated projection outcome display */}
        <div style={{
          background: 'linear-gradient(to right, rgba(139, 92, 246, 0.08), rgba(59, 130, 246, 0.08))',
          border: '1px solid rgba(139, 92, 246, 0.12)',
          borderRadius: '8px',
          padding: '0.75rem',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '0.6rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            12-Month Projected Liquidity
          </div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.4rem',
            fontWeight: 800,
            color: 'var(--color-blue)',
            marginTop: '0.25rem',
            textShadow: '0 0 10px rgba(59,130,246,0.3)',
          }}>
            <AnimatedCounter
              value={currencyParams.value}
              prefix={currencyParams.symbol}
              decimals={currencyParams.decimals}
            />
          </div>
          <div style={{ fontSize: '0.6rem', color: 'var(--color-text-secondary)', marginTop: '4px' }}>
            Compounded with current simulated yield index.
          </div>
        </div>
      </div>

    </div>
  );
}
