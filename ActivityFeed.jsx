import React, { useState } from 'react';
import { Search, ArrowUpRight, ArrowDownLeft, XCircle, Clock, CheckCircle } from 'lucide-react';
import { playClick } from '../utils/sound';

export default function ActivityFeed({ getCurrencyDetails, simMode }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  // Tab definitions
  const tabs = ['All', 'Income', 'Expense', 'Investment'];

  // Base mock transactions (in USD)
  const getTransactions = () => {
    const list = [
      { id: '1', title: 'Stripe SaaS Payout', type: 'Income', amount: 8450.00, date: '2026-06-11', status: 'Completed' },
      { id: '2', title: 'Amazon AWS Cloud Suite', type: 'Expense', amount: 1420.80, date: '2026-06-10', status: 'Completed' },
      { id: '3', title: 'Nvidia Stock (NVDA)', type: 'Investment', amount: 2500.00, date: '2026-06-08', status: 'Completed' },
      { id: '4', title: 'Adobe Creative Cloud', type: 'Expense', amount: 54.99, date: '2026-06-05', status: 'Completed' },
      { id: '5', title: 'Consulting retainer fee', type: 'Income', amount: 3500.00, date: '2026-06-03', status: 'Pending' },
      { id: '6', title: 'Vercel Pro Deployment', type: 'Expense', amount: 20.00, date: '2026-06-01', status: 'Completed' },
      { id: '7', title: 'OpenAI API Overdue', type: 'Expense', amount: 120.00, date: '2026-05-28', status: 'Failed' },
    ];

    // Simulation specific transactions injected
    if (simMode === 'bull') {
      list.unshift(
        { id: 'b1', title: 'Dividend Payout: TSLA', type: 'Income', amount: 4200.00, date: '2026-06-11', status: 'Completed' },
        { id: 'b2', title: 'Staking Rewards: ETH', type: 'Investment', amount: 1850.00, date: '2026-06-11', status: 'Completed' }
      );
    } else if (simMode === 'bear') {
      list.unshift(
        { id: 'be1', title: 'Short Position Hedge Profit', type: 'Income', amount: 2100.00, date: '2026-06-11', status: 'Completed' }
      );
    } else if (simMode === 'crash') {
      list.unshift(
        { id: 'c1', title: 'Margin Call Liquidation Fee', type: 'Expense', amount: 8500.00, date: '2026-06-11', status: 'Completed', highlight: true },
        { id: 'c2', title: 'BTC Liquidation Trigger', type: 'Investment', amount: 4800.00, date: '2026-06-11', status: 'Failed' }
      );
    }

    return list;
  };

  const transactions = getTransactions();

  // Filter logic
  const filteredTransactions = transactions.filter((t) => {
    // Tab filtering
    if (activeTab !== 'All' && t.type !== activeTab) return false;
    
    // Search query filtering
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchTitle = t.title.toLowerCase().includes(query);
      const matchType = t.type.toLowerCase().includes(query);
      const matchAmt = t.amount.toString().includes(query);
      return matchTitle || matchType || matchAmt;
    }

    return true;
  });

  // Helper to get status color/icon
  const getStatusDetails = (status) => {
    switch (status) {
      case 'Completed':
        return { color: 'var(--color-green)', icon: CheckCircle };
      case 'Pending':
        return { color: 'var(--color-gold)', icon: Clock };
      case 'Failed':
      default:
        return { color: 'var(--color-red)', icon: XCircle };
    }
  };

  return (
    <div className="glass-card" style={{ padding: '1.5rem', width: '100%', flex: 1, display: 'flex', flexDirection: 'column' }}>
      
      {/* Header with Search and Tabs */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.25rem',
        flexWrap: 'wrap',
        gap: '0.75rem',
      }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>
          Recent Activity Feed
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          {/* Custom Search bar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: 'rgba(15, 23, 42, 0.45)',
            border: '1px solid var(--border-glass)',
            borderRadius: '8px',
            padding: '0.35rem 0.75rem',
            width: '180px',
          }}>
            <Search size={14} style={{ color: 'var(--color-text-secondary)', marginRight: '6px' }} />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#fff',
                fontSize: '0.75rem',
                outline: 'none',
                width: '100%',
              }}
            />
          </div>

          {/* Quick Filters */}
          <div style={{
            display: 'flex',
            background: 'rgba(15, 23, 42, 0.3)',
            border: '1px solid var(--border-glass)',
            borderRadius: '6px',
            padding: '2px',
          }}>
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  playClick();
                  setActiveTab(tab);
                }}
                style={{
                  background: activeTab === tab ? 'var(--color-blue)' : 'transparent',
                  color: activeTab === tab ? '#fff' : 'var(--color-text-secondary)',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '0.25rem 0.6rem',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Transactions list */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.65rem',
        maxHeight: '230px',
        overflowY: 'auto',
        paddingRight: '4px',
      }}>
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((t) => {
            const statusInfo = getStatusDetails(t.status);
            const StatusIcon = statusInfo.icon;
            const currencyParams = getCurrencyDetails(t.amount);
            
            // Highlight large/danger transactions
            const isHighValExpense = t.type === 'Expense' && t.amount > 1000;
            const isHighlighted = t.highlight || isHighValExpense;

            return (
              <div
                key={t.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: isHighlighted ? 'rgba(239, 68, 68, 0.08)' : 'rgba(15, 23, 42, 0.25)',
                  border: `1px solid ${isHighlighted ? 'rgba(239, 68, 68, 0.3)' : 'var(--border-glass)'}`,
                  borderRadius: '10px',
                  padding: '0.65rem 1rem',
                  transition: 'all 0.3s ease',
                  boxShadow: isHighlighted ? '0 0 10px rgba(239, 68, 68, 0.08)' : 'none',
                }}
                className="activity-row"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  {/* Circle Direction Indicator */}
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 
                      t.status === 'Failed' ? 'rgba(239, 68, 68, 0.15)' :
                      t.type === 'Income' ? 'rgba(34, 197, 94, 0.12)' : 'rgba(59, 130, 246, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 
                      t.status === 'Failed' ? 'var(--color-red)' :
                      t.type === 'Income' ? 'var(--color-green)' : 'var(--color-blue)',
                  }}>
                    {t.type === 'Income' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                  </div>

                  <div>
                    <div style={{ color: '#fff', fontSize: '0.8rem', fontWeight: 600 }}>{t.title}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.65rem', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                      <span>{t.date}</span>
                      <span>•</span>
                      <span style={{
                        color: 
                          t.type === 'Income' ? 'var(--color-green)' :
                          t.type === 'Expense' ? 'var(--color-red)' : 'var(--color-purple)',
                        fontWeight: 600,
                      }}>{t.type}</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {/* Amount */}
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: t.status === 'Failed' ? 'var(--color-text-muted)' : (t.type === 'Income' ? 'var(--color-green)' : '#fff'),
                    textDecoration: t.status === 'Failed' ? 'line-through' : 'none',
                  }}>
                    {t.type === 'Income' ? '+' : '-'}
                    {currencyParams.symbol}
                    {currencyParams.value.toLocaleString(undefined, {
                      minimumFractionDigits: currencyParams.decimals,
                      maximumFractionDigits: currencyParams.decimals,
                    })}
                  </div>

                  {/* Status Indicator */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.6rem',
                      fontWeight: 700,
                      color: statusInfo.color,
                      textTransform: 'uppercase',
                      border: `1px solid rgba(255,255,255,0.03)`,
                      padding: '2px 6px',
                      borderRadius: '4px',
                      background: 'rgba(15,23,42,0.4)',
                    }}
                    title={`Transaction is ${t.status}`}
                  >
                    <StatusIcon size={10} />
                    <span>{t.status}</span>
                  </div>
                </div>

              </div>
            );
          })
        ) : (
          <div style={{
            padding: '2rem',
            textAlign: 'center',
            color: 'var(--color-text-muted)',
            fontSize: '0.75rem',
          }}>
            No matching transactions found.
          </div>
        )}
      </div>

    </div>
  );
}
