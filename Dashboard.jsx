import React, { useState, useEffect } from 'react';
import { Shield, Sparkles, Volume2, VolumeX, RefreshCw, Layers, Zap, Clock } from 'lucide-react';
import ParticlesBackground from './ParticlesBackground';
import HeroSection from './HeroSection';
import AnalyticsSection from './AnalyticsSection';
import AiInsights from './AiInsights';
import ActivityFeed from './ActivityFeed';
import PerformanceScore from './PerformanceScore';
import MarketSimulator from './MarketSimulator';
import { toggleSound, playClick, playSuccess, playAlert } from '../utils/sound';

export default function Dashboard() {
  const [currency, setCurrency] = useState('USD');
  const [simMode, setSimMode] = useState('normal');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [congratsToast, setCongratsToast] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Market Tickers State
  const [tickers, setTickers] = useState([
    { symbol: 'BTC', price: 67450.00, change: 1.25 },
    { symbol: 'ETH', price: 3520.10, change: -0.42 },
    { symbol: 'AAPL', price: 184.20, change: 0.82 },
    { symbol: 'TSLA', price: 178.60, change: 2.45 },
    { symbol: 'GLD', price: 220.45, change: 0.12 },
    { symbol: 'MSFT', price: 415.50, change: -0.18 },
  ]);

  // Live Time Clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Live Market Prices Tick Emulator
  useEffect(() => {
    const tick = setInterval(() => {
      setTickers((prevTickers) =>
        prevTickers.map((t) => {
          const changePercent = (Math.random() - 0.5) * 0.4; // +/- 0.2%
          const nextPrice = t.price * (1 + changePercent / 100);
          const nextChange = t.change + changePercent;
          return {
            ...t,
            price: nextPrice,
            change: Number(nextChange.toFixed(2)),
          };
        })
      );
    }, 3000);
    return () => clearInterval(tick);
  }, []);

  // Handle sound state changes
  const handleToggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    toggleSound(nextState);
    setTimeout(() => {
      if (nextState) playClick();
    }, 50);
  };

  // Toast handler for target achievements
  const triggerCongrats = (message) => {
    playSuccess();
    setCongratsToast(message);
    setTimeout(() => {
      setCongratsToast(null);
    }, 4500);
  };

  // When simulation mode changes, play respective sound alerts
  const handleSimChange = (mode) => {
    setSimMode(mode);
    if (mode === 'crash') {
      playAlert();
    } else if (mode === 'bull') {
      playSuccess();
    } else {
      playClick();
    }
  };

  // Convert USD base rate to selected currency details
  const getCurrencyDetails = (val) => {
    let symbol = '$';
    let rate = 1.0;
    let decimals = 2;
    
    if (currency === 'EUR') {
      symbol = '€';
      rate = 0.88;
    } else if (currency === 'GBP') {
      symbol = '£';
      rate = 0.77;
    } else if (currency === 'BTC') {
      symbol = '₿ ';
      rate = 0.000015;
      decimals = 5;
    }

    return {
      value: val * rate,
      symbol,
      decimals
    };
  };

  // Base Data Model (USD)
  const baseData = {
    totalBalance: 124892.45,
    monthlyRevenue: 32450.00,
    expenses: 14210.80,
    profitGrowth: 28.4,
    investmentReturns: 48150.30,
    healthScore: 780,
  };

  // Apply Simulation multipliers
  const getSimulatedData = () => {
    const data = { ...baseData };
    if (simMode === 'bull') {
      data.totalBalance *= 1.15;
      data.monthlyRevenue *= 1.08;
      data.expenses *= 0.95;
      data.investmentReturns *= 1.25;
      data.profitGrowth = 38.6;
      data.healthScore = 825;
    } else if (simMode === 'bear') {
      data.totalBalance *= 0.88;
      data.monthlyRevenue *= 0.95;
      data.expenses *= 1.05;
      data.investmentReturns *= 0.82;
      data.profitGrowth = 12.1;
      data.healthScore = 710;
    } else if (simMode === 'crash') {
      data.totalBalance *= 0.75;
      data.monthlyRevenue *= 0.90;
      data.expenses *= 1.15;
      data.investmentReturns *= 0.65;
      data.profitGrowth = -15.2;
      data.healthScore = 605;
    }
    return data;
  };

  const simData = getSimulatedData();

  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh', paddingBottom: '3rem' }}>
      <ParticlesBackground />

      {/* Top Banner Ticker */}
      <div className="ticker-wrap">
        <div className="ticker">
          {[...tickers, ...tickers].map((t, idx) => (
            <div key={`${t.symbol}-${idx}`} className="ticker-item">
              <span style={{ color: '#fff', marginRight: '6px' }}>{t.symbol}</span>
              <span style={{ color: '#94a3b8', marginRight: '6px' }}>
                ${t.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span style={{ color: t.change >= 0 ? '#22c55e' : '#ef4444' }}>
                {t.change >= 0 ? '+' : ''}{t.change}%
              </span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '1.5rem 1.5rem 0 1.5rem' }}>
        
        {/* Main Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Layers style={{ color: 'var(--color-purple)' }} className="spin-slow-anim" size={28} />
              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '2rem',
                letterSpacing: '-0.03em',
                background: 'linear-gradient(to right, #3b82f6, #8b5cf6, #f59e0b)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                GenSkills Finance Intelligence
              </h1>
              <span style={{
                background: 'rgba(139, 92, 246, 0.15)',
                border: '1px solid var(--border-neon-purple)',
                padding: '2px 8px',
                borderRadius: '9999px',
                fontSize: '0.65rem',
                color: 'var(--color-purple)',
                fontWeight: 600,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}>
                v3.0 HUD
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>
              Autonomous 3D Analytics & Automated Risk Audits
            </p>
          </div>

          {/* Settings Panel */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            
            {/* Clock Widget */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(15, 23, 42, 0.45)',
              border: '1px solid var(--border-glass)',
              borderRadius: '8px',
              padding: '0.5rem 1rem',
              fontSize: '0.8rem',
              fontFamily: 'var(--font-display)',
              fontWeight: 500,
            }}>
              <Clock size={14} style={{ color: 'var(--color-blue)' }} />
              <span>{currentTime.toLocaleTimeString()}</span>
            </div>

            {/* Sound Toggle */}
            <button
              onClick={handleToggleSound}
              style={{
                background: soundEnabled ? 'rgba(59, 130, 246, 0.15)' : 'rgba(15, 23, 42, 0.45)',
                border: `1px solid ${soundEnabled ? 'var(--color-blue)' : 'var(--border-glass)'}`,
                borderRadius: '8px',
                padding: '0.5rem',
                cursor: 'pointer',
                color: soundEnabled ? 'var(--color-blue)' : 'var(--color-text-secondary)',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              title="Toggle Audio Feedback"
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>

            {/* Currency Selector */}
            <div style={{ display: 'flex', background: 'rgba(15, 23, 42, 0.45)', border: '1px solid var(--border-glass)', borderRadius: '8px', padding: '2px' }}>
              {['USD', 'EUR', 'GBP', 'BTC'].map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    playClick();
                    setCurrency(c);
                  }}
                  style={{
                    background: currency === c ? 'var(--color-blue)' : 'transparent',
                    color: currency === c ? '#fff' : 'var(--color-text-secondary)',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '0.4rem 0.8rem',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Simulator Mode Indicator */}
            {simMode !== 'normal' && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 
                  simMode === 'bull' ? 'rgba(34, 197, 94, 0.15)' : 
                  simMode === 'bear' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                border: `1px solid ${
                  simMode === 'bull' ? 'var(--color-green)' : 
                  simMode === 'bear' ? 'var(--color-gold)' : 'var(--color-red)'
                }`,
                borderRadius: '8px',
                padding: '0.5rem 1rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 
                  simMode === 'bull' ? 'var(--color-green)' : 
                  simMode === 'bear' ? 'var(--color-gold)' : 'var(--color-red)',
              }}>
                <Zap size={12} className="pulse-ring-anim" />
                <span style={{ textTransform: 'uppercase' }}>{simMode} MODE ACTIVE</span>
              </div>
            )}
          </div>
        </header>

        {/* Hero cards summary section */}
        <HeroSection simData={simData} getCurrencyDetails={getCurrencyDetails} />

        {/* Dashboard Center Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: '1.5rem',
          marginTop: '2rem'
        }}>
          {/* Left Side: Charts and Transactions (8 cols out of 12) */}
          <div style={{ gridColumn: 'span 8', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <AnalyticsSection simMode={simMode} getCurrencyDetails={getCurrencyDetails} />
            <ActivityFeed getCurrencyDetails={getCurrencyDetails} simMode={simMode} />
          </div>

          {/* Right Side: AI Panel, Simulator and Gauges (4 cols out of 12) */}
          <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <AiInsights simMode={simMode} getCurrencyDetails={getCurrencyDetails} />
            <PerformanceScore healthScore={simData.healthScore} onTriggerCelebration={triggerCongrats} />
            <MarketSimulator simMode={simMode} onSimChange={handleSimChange} />
          </div>
        </div>
      </div>

      {/* Floating Congrats Toast */}
      {congratsToast && (
        <div className="congratulation-toast">
          <div style={{
            background: 'var(--color-gold)',
            color: '#000',
            borderRadius: '50%',
            width: '28px',
            height: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
          }}>
            🏆
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>Goal Achieved!</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{congratsToast}</div>
          </div>
        </div>
      )}
    </div>
  );
}
