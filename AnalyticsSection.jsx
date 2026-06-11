import React, { useState, useEffect } from 'react';
import { Calendar, HelpCircle, Activity, Award, Percent } from 'lucide-react';
import { playClick, playHover } from '../utils/sound';

export default function AnalyticsSection({ simMode, getCurrencyDetails }) {
  const [timeRange, setTimeRange] = useState('Month');
  const [activePoint, setActivePoint] = useState(null);
  const [activeBar, setActiveBar] = useState(null);
  const [activeDonut, setActiveDonut] = useState(null);

  // Time ranges: Day, Week, Month, Year
  const timeRanges = ['Day', 'Week', 'Month', 'Year'];

  // Line chart data mapping
  const getLineData = () => {
    // Return Jan - Jun months
    const xCoords = [30, 120, 210, 300, 390, 480];
    let revY = [130, 100, 110, 70, 90, 40];
    let expY = [160, 130, 140, 110, 120, 95];
    let labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

    if (timeRange === 'Day') {
      labels = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];
      revY = [150, 120, 80, 90, 110, 60];
      expY = [170, 150, 130, 140, 120, 100];
    } else if (timeRange === 'Week') {
      labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      revY = [140, 110, 120, 85, 75, 50];
      expY = [165, 145, 135, 115, 125, 105];
    } else if (timeRange === 'Year') {
      labels = ['21', '22', '23', '24', '25', '26'];
      revY = [160, 120, 95, 75, 60, 35];
      expY = [175, 150, 135, 125, 110, 85];
    }

    // Adjust based on simulation
    if (simMode === 'bull') {
      revY = revY.map(y => Math.max(15, y - 20));
      expY = expY.map(y => Math.min(185, y + 10));
    } else if (simMode === 'bear') {
      revY = revY.map(y => Math.min(185, y + 15));
      expY = expY.map(y => Math.max(15, y - 10));
    } else if (simMode === 'crash') {
      revY = revY.map(y => Math.min(185, y + 35));
      expY = expY.map(y => Math.max(15, y - 25));
    }

    return { xCoords, revY, expY, labels };
  };

  const lineData = getLineData();

  // Create SVG path string from points
  const getPathString = (xs, ys) => {
    return ys.reduce((acc, y, idx) => {
      return idx === 0 ? `M ${xs[idx]} ${y}` : `${acc} L ${xs[idx]} ${y}`;
    }, '');
  };

  // Create SVG area string for gradients
  const getAreaString = (xs, ys) => {
    const path = getPathString(xs, ys);
    return `${path} L ${xs[xs.length - 1]} 190 L ${xs[0]} 190 Z`;
  };

  // 3D Bar chart data
  const getBarData = () => {
    const categories = [
      { name: 'Housing', val: 40, color: '239, 68, 68' },
      { name: 'Food', val: 18, color: '59, 130, 246' },
      { name: 'Crypto', val: 12, color: '139, 92, 246' },
      { name: 'Travel', val: 10, color: '245, 158, 11' },
      { name: 'Utilities', val: 8, color: '34, 197, 94' },
      { name: 'Others', val: 12, color: '148, 163, 184' },
    ];

    if (simMode === 'bull') {
      categories[2].val = 22; // Crypto up
      categories[3].val = 15; // Travel up
      categories[0].val = 33; // Housing percentage down
    } else if (simMode === 'crash') {
      categories[2].val = 3;  // Crypto crashes
      categories[0].val = 55; // Housing dominates
      categories[3].val = 4;  // Travel drops
    }

    return categories;
  };

  const barData = getBarData();

  // Donut chart segments calculations
  const donutData = [
    { name: 'Stocks', val: 35, color: '#3b82f6' },
    { name: 'Bonds', val: 20, color: '#8b5cf6' },
    { name: 'Real Estate', val: 20, color: '#f59e0b' },
    { name: 'Crypto', val: 15, color: '#22c55e' },
    { name: 'Cash', val: 10, color: '#ef4444' }
  ];

  if (simMode === 'bull') {
    donutData[3].val = 25; // Crypto up
    donutData[0].val = 40; // Stocks up
    donutData[4].val = 5;  // Less cash
  } else if (simMode === 'crash') {
    donutData[3].val = 2;   // Crypto tanked
    donutData[0].val = 23;  // Stocks tanked
    donutData[4].val = 45;  // Cash is king now
  }

  // Calculate cumulative percentages for Donut SVG rendering
  let donutTotal = donutData.reduce((acc, d) => acc + d.val, 0);
  let accumulatedPercent = 0;

  // Generate 28 days for Heatmap (4 weeks x 7 days)
  const getHeatmapGrid = () => {
    const grid = [];
    const seed = simMode === 'bull' ? 1.4 : simMode === 'crash' ? 0.6 : 1.0;
    
    for (let day = 0; day < 7; day++) {
      const row = [];
      for (let week = 0; week < 12; week++) {
        // Pseudo-random but consistent transaction activity indicator
        const baseVal = ((day * 3 + week * 7) % 5);
        let intensity = Math.min(Math.round(baseVal * seed), 4);
        row.push({
          intensity,
          transactions: Math.round(intensity * 3.5 * seed),
          date: `Wk ${week + 1}, Day ${day + 1}`
        });
      }
      grid.push(row);
    }
    return grid;
  };

  const heatmapGrid = getHeatmapGrid();
  const intensityColors = [
    'rgba(30, 41, 59, 0.3)', // Empty / low
    'rgba(59, 130, 246, 0.2)', // Light blue
    'rgba(139, 92, 246, 0.4)', // Medium purple
    'rgba(139, 92, 246, 0.7)', // Active purple
    '#f59e0b', // Hot Gold
  ];

  return (
    <div className="glass-card" style={{ padding: '1.5rem', width: '100%' }}>
      {/* Chart Section Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity size={18} style={{ color: 'var(--color-blue)' }} />
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem' }}>
            3D Financial Analytics Engine
          </h3>
        </div>

        {/* Time Selector */}
        <div style={{ display: 'flex', background: 'rgba(15, 23, 42, 0.3)', border: '1px solid var(--border-glass)', borderRadius: '6px', padding: '2px' }}>
          {timeRanges.map((range) => (
            <button
              key={range}
              onClick={() => {
                playClick();
                setTimeRange(range);
              }}
              style={{
                background: timeRange === range ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                color: timeRange === range ? 'var(--color-blue)' : 'var(--color-text-secondary)',
                border: 'none',
                borderRadius: '4px',
                padding: '0.25rem 0.75rem',
                fontSize: '0.7rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Main Charts Subgrid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>
        
        {/* Line Chart Component - spans 8 columns */}
        <div style={{ gridColumn: 'span 8', position: 'relative' }}>
          <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '0.75rem', fontSize: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-blue)', boxShadow: 'var(--glow-blue)' }}></div>
              <span style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>Revenue Flow</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-red)', boxShadow: 'var(--glow-red)' }}></div>
              <span style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>Operating Expenses</span>
            </div>
          </div>

          {/* SVG Glowing Line graph */}
          <div style={{ position: 'relative', width: '100%', height: '210px' }}>
            <svg
              viewBox="0 0 510 200"
              style={{ width: '100%', height: '100%', overflow: 'visible' }}
              onMouseLeave={() => setActivePoint(null)}
            >
              <defs>
                {/* Glow Filter */}
                <filter id="glow-blue-filter" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="glow-red-filter" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                {/* Gradients */}
                <linearGradient id="blue-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-blue)" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="var(--color-blue)" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="red-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-red)" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="var(--color-red)" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="30" y1="20" x2="480" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              <line x1="30" y1="75" x2="480" y2="75" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              <line x1="30" y1="130" x2="480" y2="130" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              <line x1="30" y1="185" x2="480" y2="185" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

              {/* Area Under Curves */}
              <path d={getAreaString(lineData.xCoords, lineData.revY)} fill="url(#blue-grad)" />
              <path d={getAreaString(lineData.xCoords, lineData.expY)} fill="url(#red-grad)" />

              {/* Glowing Lines */}
              <path
                d={getPathString(lineData.xCoords, lineData.revY)}
                fill="none"
                stroke="var(--color-blue)"
                strokeWidth="3"
                filter="url(#glow-blue-filter)"
                strokeLinecap="round"
              />
              <path
                d={getPathString(lineData.xCoords, lineData.expY)}
                fill="none"
                stroke="var(--color-red)"
                strokeWidth="2.5"
                filter="url(#glow-red-filter)"
                strokeLinecap="round"
              />

              {/* Interactive Hover Grid locators */}
              {activePoint !== null && (
                <>
                  <line
                    x1={lineData.xCoords[activePoint]}
                    y1="20"
                    x2={lineData.xCoords[activePoint]}
                    y2="185"
                    stroke="rgba(255,255,255,0.15)"
                    strokeDasharray="4 4"
                    strokeWidth="1.5"
                  />
                  {/* Revenue marker */}
                  <circle
                    cx={lineData.xCoords[activePoint]}
                    cy={lineData.revY[activePoint]}
                    r="6"
                    fill="var(--color-blue)"
                    stroke="#fff"
                    strokeWidth="2"
                    style={{ filter: 'drop-shadow(0 0 5px var(--color-blue))' }}
                  />
                  {/* Expense marker */}
                  <circle
                    cx={lineData.xCoords[activePoint]}
                    cy={lineData.expY[activePoint]}
                    r="6"
                    fill="var(--color-red)"
                    stroke="#fff"
                    strokeWidth="2"
                    style={{ filter: 'drop-shadow(0 0 5px var(--color-red))' }}
                  />
                </>
              )}

              {/* Data points hitboxes */}
              {lineData.xCoords.map((x, idx) => (
                <rect
                  key={idx}
                  x={x - 20}
                  y="10"
                  width="40"
                  height="180"
                  fill="transparent"
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => {
                    setActivePoint(idx);
                    playHover();
                  }}
                />
              ))}

              {/* X Axis Labels */}
              {lineData.labels.map((lbl, idx) => (
                <text
                  key={idx}
                  x={lineData.xCoords[idx]}
                  y="198"
                  fill="var(--color-text-secondary)"
                  fontSize="9"
                  fontWeight="600"
                  textAnchor="middle"
                  fontFamily="var(--font-display)"
                >
                  {lbl}
                </text>
              ))}
            </svg>

            {/* Custom Floating Holographic Tooltip */}
            {activePoint !== null && (
              <div style={{
                position: 'absolute',
                top: `${Math.min(lineData.revY[activePoint], lineData.expY[activePoint]) - 60}px`,
                left: `${(lineData.xCoords[activePoint] / 510) * 100}%`,
                transform: 'translateX(-50%)',
                background: 'rgba(15, 23, 42, 0.95)',
                border: '1px solid var(--border-neon-blue)',
                boxShadow: 'var(--glow-blue)',
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                pointerEvents: 'none',
                zIndex: 100,
                width: '130px',
                fontSize: '0.7rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
              }}>
                <div style={{ fontWeight: 600, color: 'var(--color-text-muted)' }}>{lineData.labels[activePoint]} Status</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff' }}>
                  <span>Rev:</span>
                  <span style={{ color: 'var(--color-blue)', fontWeight: 700 }}>
                    {getCurrencyDetails((190 - lineData.revY[activePoint]) * 180).symbol}
                    {Math.round(getCurrencyDetails((190 - lineData.revY[activePoint]) * 180).value).toLocaleString()}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fff' }}>
                  <span>Exp:</span>
                  <span style={{ color: 'var(--color-red)', fontWeight: 700 }}>
                    {getCurrencyDetails((190 - lineData.expY[activePoint]) * 180).symbol}
                    {Math.round(getCurrencyDetails((190 - lineData.expY[activePoint]) * 180).value).toLocaleString()}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3D Isometric Bar Chart - spans 4 columns */}
        <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column' }}>
          <h4 style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
            3D Sector Expenditure
          </h4>
          
          <div className="chart-container-3d">
            {barData.map((bar, idx) => {
              // Calculate dynamic height based on values
              const heightPx = `${bar.val * 3.5}px`;
              return (
                <div
                  key={bar.name}
                  className="bar-3d-wrapper"
                  onMouseEnter={() => {
                    setActiveBar(idx);
                    playHover();
                  }}
                  onMouseLeave={() => setActiveBar(null)}
                >
                  <div
                    className={`bar-3d ${idx === 0 || idx === 2 ? 'bar-3d-expense' : ''}`}
                    style={{ height: heightPx }}
                  >
                    <div className="bar-3d-face bar-3d-front" style={bar.color ? { background: `linear-gradient(to top, rgba(${bar.color}, 0.8), rgba(${bar.color}, 0.5))` } : {}} />
                    <div className="bar-3d-face bar-3d-back" />
                    <div className="bar-3d-face bar-3d-left" style={bar.color ? { background: `linear-gradient(to top, rgba(${bar.color}, 0.7), rgba(${bar.color}, 0.4))` } : {}} />
                    <div className="bar-3d-face bar-3d-right" style={bar.color ? { background: `linear-gradient(to top, rgba(${bar.color}, 0.7), rgba(${bar.color}, 0.4))` } : {}} />
                    <div className="bar-3d-face bar-3d-top" style={bar.color ? { background: `rgb(${bar.color})`, boxShadow: `0 0 10px rgba(${bar.color}, 0.8)` } : {}} />
                  </div>
                  <span className="bar-label-3d">{bar.name}</span>
                </div>
              );
            })}

            {/* Custom bar chart tooltip */}
            {activeBar !== null && (
              <div style={{
                position: 'absolute',
                bottom: '140px',
                background: 'rgba(15, 23, 42, 0.95)',
                border: `1px solid rgba(${barData[activeBar].color}, 0.5)`,
                boxShadow: `0 0 15px rgba(${barData[activeBar].color}, 0.25)`,
                borderRadius: '8px',
                padding: '0.4rem 0.6rem',
                fontSize: '0.65rem',
                textAlign: 'center',
                zIndex: 100,
              }}>
                <span style={{ color: '#fff', fontWeight: 600 }}>{barData[activeBar].name}: </span>
                <span style={{ color: `rgb(${barData[activeBar].color})`, fontWeight: 700 }}>{barData[activeBar].val}%</span>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Bottom Sub-Dashboard Grid: 3D Donut, Goal Rings, Activity Heatmap */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: '1.5rem',
        marginTop: '1.5rem',
        borderTop: '1px solid var(--border-glass)',
        paddingTop: '1.5rem'
      }}>
        
        {/* Donut Chart (4 cols) */}
        <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column' }}>
          <h4 style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
            3D Asset Allocation
          </h4>
          
          <div style={{
            position: 'relative',
            height: '140px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {/* SVG Segment tilted in 3D using CSS transform */}
            <svg
              viewBox="0 0 200 200"
              style={{
                width: '160px',
                height: '160px',
                transform: 'rotateX(50deg) rotateZ(-40deg)',
                transformStyle: 'preserve-3d',
                overflow: 'visible',
              }}
            >
              {donutData.map((seg, idx) => {
                const percent = (seg.val / donutTotal) * 100;
                const dashArray = `${percent} ${100 - percent}`;
                const dashOffset = 100 - accumulatedPercent + 25; // +25 to start at top
                accumulatedPercent += percent;

                // Move active segment out of the circle plane in 3D Space
                const isActive = activeDonut === idx;
                const segmentStyle = {
                  transform: isActive ? 'translateZ(15px) scale(1.05)' : 'translateZ(0px) scale(1)',
                  transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  transformOrigin: '100px 100px',
                  cursor: 'pointer',
                };

                return (
                  <circle
                    key={seg.name}
                    cx="100"
                    cy="100"
                    r="65"
                    fill="transparent"
                    stroke={seg.color}
                    strokeWidth="22"
                    strokeDasharray={dashArray}
                    strokeDashoffset={dashOffset}
                    pathLength="100"
                    style={segmentStyle}
                    onMouseEnter={() => {
                      setActiveDonut(idx);
                      playHover();
                    }}
                    onMouseLeave={() => setActiveDonut(null)}
                  />
                );
              })}
            </svg>

            {/* Custom donut middle tag */}
            <div style={{
              position: 'absolute',
              pointerEvents: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}>
              {activeDonut !== null ? (
                <>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#fff' }}>
                    {donutData[activeDonut].name}
                  </span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: donutData[activeDonut].color }}>
                    {donutData[activeDonut].val}%
                  </span>
                </>
              ) : (
                <>
                  <span style={{ fontSize: '0.6rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Portfolio</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--color-blue)' }}>Diversified</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Nested Radial Goals progress rings (4 cols) */}
        <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column' }}>
          <h4 style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
            Savings & Reserve Caps
          </h4>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', height: '120px' }}>
            <div style={{ position: 'relative', width: '110px', height: '110px' }}>
              <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                {/* Ring 1 - Tesla Fund */}
                <circle cx="50" cy="50" r="42" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="6" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="transparent"
                  stroke="var(--color-blue)"
                  strokeWidth="6"
                  strokeDasharray={`${2 * Math.PI * 42}`}
                  strokeDashoffset={`${2 * Math.PI * 42 * (1 - 0.88)}`}
                  strokeLinecap="round"
                  style={{ filter: 'drop-shadow(0 0 2px var(--color-blue))' }}
                />

                {/* Ring 2 - Crypto Growth */}
                <circle cx="50" cy="50" r="32" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="6" />
                <circle
                  cx="50"
                  cy="50"
                  r="32"
                  fill="transparent"
                  stroke="var(--color-purple)"
                  strokeWidth="6"
                  strokeDasharray={`${2 * Math.PI * 32}`}
                  strokeDashoffset={`${2 * Math.PI * 32 * (1 - 0.58)}`}
                  strokeLinecap="round"
                  style={{ filter: 'drop-shadow(0 0 2px var(--color-purple))' }}
                />

                {/* Ring 3 - Cash Emergency */}
                <circle cx="50" cy="50" r="22" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="6" />
                <circle
                  cx="50"
                  cy="50"
                  r="22"
                  fill="transparent"
                  stroke="var(--color-gold)"
                  strokeWidth="6"
                  strokeDasharray={`${2 * Math.PI * 22}`}
                  strokeDashoffset={`${2 * Math.PI * 22 * (1 - 0.72)}`}
                  strokeLinecap="round"
                  style={{ filter: 'drop-shadow(0 0 2px var(--color-gold))' }}
                />
              </svg>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.65rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--color-blue)', borderRadius: '2px' }} />
                <div>
                  <div style={{ color: '#fff', fontWeight: 600 }}>Capital Cap (88%)</div>
                  <div style={{ color: 'var(--color-text-secondary)' }}>Tesla Fund</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--color-purple)', borderRadius: '2px' }} />
                <div>
                  <div style={{ color: '#fff', fontWeight: 600 }}>Staking Yield (58%)</div>
                  <div style={{ color: 'var(--color-text-secondary)' }}>Ethereum Node</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--color-gold)', borderRadius: '2px' }} />
                <div>
                  <div style={{ color: '#fff', fontWeight: 600 }}>Reserve Cap (72%)</div>
                  <div style={{ color: 'var(--color-text-secondary)' }}>Emergency Cushion</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Transaction Heatmap (4 cols) */}
        <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column' }}>
          <h4 style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
            Daily Activity Velocity
          </h4>

          <div style={{
            display: 'grid',
            gridTemplateRows: 'repeat(7, 1fr)',
            gridAutoFlow: 'column',
            gap: '3px',
            marginTop: '0.5rem',
            width: '100%',
            height: '110px'
          }}>
            {heatmapGrid.map((row, dayIdx) =>
              row.map((cell, wkIdx) => (
                <div
                  key={`${dayIdx}-${wkIdx}`}
                  style={{
                    background: intensityColors[cell.intensity],
                    borderRadius: '2px',
                    width: '100%',
                    height: '100%',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: cell.intensity === 4 ? '0 0 5px var(--color-gold)' : 'none',
                  }}
                  title={`${cell.date}: ${cell.transactions} transactions`}
                  onMouseEnter={playHover}
                />
              ))
            )}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.6rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
            <span>12w Ago</span>
            <span>Today</span>
          </div>
        </div>

      </div>

    </div>
  );
}
