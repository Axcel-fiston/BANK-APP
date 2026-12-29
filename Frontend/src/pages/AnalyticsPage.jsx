import React from 'react';
import { formatBif as bif } from '../data.js';
import { dailyTotals, monthLabel, monthTransactions, spendingCategories, totalsFor } from './analyticsData.js';

function SpendingChart({ items, month }) {
  const daily = dailyTotals(items, month);
  let running = 0;
  const points = daily.map(amount => (running += amount));
  const max = Math.max(...points, 1);
  const coords = points.map((amount, index) => `${(index / Math.max(points.length - 1, 1)) * 100},${94 - (amount / max) * 78}`).join(' ');
  return <div className="analytics-chart-wrap"><div className="analytics-chart-copy"><span>Spent this month</span><strong>{bif(daily.reduce((sum, amount) => sum + amount, 0))}</strong><small>Spending builds through the month</small></div><svg className="analytics-chart" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={`Cumulative spending trend for ${month}`}>{[20, 45, 70, 95].map(y => <line key={y} x1="0" x2="100" y1={y} y2={y} />)}<polyline points={coords} />{points.length > 0 && <circle cx="100" cy={94 - (points.at(-1) / max) * 78} r="2.3" />}</svg><div className="analytics-chart-labels"><span>1</span><span>{Math.ceil(daily.length / 2)}</span><span>{daily.length}</span></div></div>;
}

function OverviewCard({ className = '', label, title, icon, children, onClick }) {
  return <button type="button" className={`analytics-feature-card analytics-overview-card ${className}`} onClick={onClick}><div className="analytics-card-heading"><div><span className="analytics-card-kicker">{label}</span><h3>{title}</h3></div><span className="analytics-card-icon">{icon}</span></div>{children}<span className="analytics-open-hint">View details <b>↗</b></span></button>;
}

export default function AnalyticsPage({ activity, month, onMonthChange, balance, budget, onOpenDetail }) {
  const items = monthTransactions(activity, month);
  const { income, spent } = totalsFor(items);
  const net = income - spent;
  const categories = spendingCategories(items);
  const label = monthLabel(month);
  const thisMonth = new Date().toISOString().slice(0, 7);
  const date = new Date(`${month}-01T12:00:00`);
  const changeMonth = offset => {
    const next = new Date(date.getFullYear(), date.getMonth() + offset, 1);
    onMonthChange(`${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}`);
  };
  const categoryList = Object.entries(categories).sort((a, b) => b[1].amount - a[1].amount);

  return <section className="analytics-page" id="analytics">
    <div className="section-heading analytics-title-row"><div><span className="eyebrow">YOUR MONEY AT A GLANCE</span><h2>Analytics</h2></div><div className="analytics-period"><button aria-label="Previous month" onClick={() => changeMonth(-1)}>‹</button><strong>{label}</strong><button aria-label="Next month" disabled={month === thisMonth} onClick={() => changeMonth(1)}>›</button></div></div>
    <div className="analytics-feature-grid">
      <OverviewCard className="analytics-spending-card" label="SPENDING" title="Your spending trend" icon="↗" onClick={() => onOpenDetail('spending')}><SpendingChart items={items} month={month} /><div className="analytics-category-inline">{categoryList.length ? categoryList.slice(0, 3).map(([name, value]) => <span key={name}><i />{name} <b>{bif(value.amount)}</b></span>) : <span className="analytics-muted">No spending recorded this month.</span>}</div></OverviewCard>
      <div className="analytics-side-cards">
        <OverviewCard className="analytics-small-card" label="MONEY IN" title="Income" icon="＋" onClick={() => onOpenDetail('income')}><strong className="analytics-big-number">{bif(income)}</strong><div className="analytics-mini-bars" aria-hidden="true">{[24, 42, 30, 58, 38, 72, 48, 86, 56, 68, 42, 76].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div><span className="analytics-card-foot">Received this month</span></OverviewCard>
        <OverviewCard className="analytics-small-card analytics-flow-card" label="INCOME − SPENDING" title="Net cash flow" icon="⇄" onClick={() => onOpenDetail('cashflow')}><strong className={`analytics-big-number ${net < 0 ? 'negative' : 'positive'}`}>{net < 0 ? '− ' : '+ '}{bif(Math.abs(net))}</strong><div className="analytics-flow-bars"><span><i className="income-bar" /> <b>{bif(income)}</b></span><span><i className="spend-bar" /> <b>{bif(spent)}</b></span></div><span className="analytics-card-foot">For {label}</span></OverviewCard>
      </div>
    </div>
    <div className="analytics-lower-grid">
      <OverviewCard className="analytics-assets-card" label="ACCOUNT SNAPSHOT" title="Total assets" icon="◉" onClick={() => onOpenDetail('assets')}><div className="analytics-assets-copy"><strong className="analytics-big-number">{bif(Math.max(0, balance))}</strong><span className="analytics-card-foot">Available account balance</span></div><div className="analytics-donut" aria-hidden="true"><div><span>Cash</span><b>100%</b></div></div></OverviewCard>
      <OverviewCard className="analytics-breakdown-card" label="MONTHLY LIMIT" title="Budget" icon="◴" onClick={() => onOpenDetail('budget')}><strong className={`analytics-big-number ${budget && spent > budget ? 'negative' : ''}`}>{budget ? bif(Math.max(0, budget - spent)) : 'Set a budget'}</strong><span className="analytics-card-foot">{budget ? `Left to spend · ${bif(spent)} spent` : 'Track how much you want to spend'}</span><span className="analytics-track"><i style={{ width: `${budget ? Math.min(100, spent / budget * 100) : 0}%` }} /></span></OverviewCard>
    </div>
  </section>;
}
