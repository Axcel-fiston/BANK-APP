import React, { useState } from 'react';
import { formatBif as bif } from '../data.js';
import AnalyticsDetailHeader from './AnalyticsDetailHeader.jsx';
import { dailyTotals, monthLabel, spendingCategories } from './analyticsData.js';

export default function SpendingPage({ items, month, onBack }) {
  const [activeTab, setActiveTab] = useState('Category');
  const daily = dailyTotals(items, month);
  let running = 0;
  const points = daily.map(value => (running += value));
  const max = Math.max(...points, 1);
  const line = points.map((value, index) => `${(index / Math.max(points.length - 1, 1)) * 100},${95 - value / max * 85}`).join(' ');
  const categories = Object.entries(spendingCategories(items)).sort((a, b) => b[1].amount - a[1].amount);
  const total = daily.reduce((sum, value) => sum + value, 0);
  const merchantTotals = items.filter(item => item.amount < 0).reduce((result, item) => { result[item.name] = result[item.name] || { amount: 0, count: 0 }; result[item.name].amount += Math.abs(item.amount); result[item.name].count += 1; return result; }, {});
  const rows = activeTab === 'Category' ? categories.map(([name, data]) => ({ name, ...data })) : activeTab === 'Merchant' ? Object.entries(merchantTotals).map(([name, data]) => ({ name, ...data })).sort((a, b) => b.amount - a.amount) : activeTab === 'Transaction' ? items.filter(item => item.amount < 0).map(item => ({ name: item.name, amount: Math.abs(item.amount), count: 1, date: item.date })) : [{ name: 'Personal account', amount: total, count: items.filter(item => item.amount < 0).length }];
  return <section className="analytics-detail-page">
    <AnalyticsDetailHeader title="Spent" month={monthLabel(month)} back={onBack} />
    <div className="analytics-detail-summary"><span>Spent · Personal</span><strong>{bif(total)}</strong><small>▲ Spending this month</small></div>
    <article className="analytics-detail-card"><h2>Spending over time</h2><div className="analytics-detail-chart"><svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Daily cumulative spending"><defs><linearGradient id="spendFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#9aca4b" stopOpacity=".23"/><stop offset="1" stopColor="#9aca4b" stopOpacity="0"/></linearGradient></defs>{[15, 40, 65, 90].map(y => <line key={y} x1="0" x2="100" y1={y} y2={y} />)}<polygon points={`0,100 ${line} 100,100`} /><polyline points={line} /></svg><div className="analytics-detail-axis"><span>1 {monthLabel(month).slice(0, 3)}</span><span>{daily.length} {monthLabel(month).slice(0, 3)}</span></div></div></article>
    <div className="analytics-detail-tabs">{['Category', 'Merchant', 'Transaction', 'Account'].map(tab => <button type="button" className={activeTab === tab ? 'selected' : ''} key={tab} onClick={() => setActiveTab(tab)}>{tab}</button>)}</div>
    <article className="analytics-detail-card analytics-detail-list">{rows.length ? rows.map((row, index) => <div className="analytics-detail-row" key={`${row.name}-${index}`}><span className="analytics-detail-symbol">{activeTab === 'Account' ? '◉' : '↔'}</span><div><strong>{row.name}</strong><small>{row.date || `${row.count} transaction${row.count === 1 ? '' : 's'}`}</small></div><b>− {bif(row.amount)}{activeTab !== 'Transaction' && <small>{total ? `${Math.round(row.amount / total * 100)}%` : '0%'}</small>}</b></div>) : <p className="analytics-empty">No spending recorded this month.</p>}</article>
  </section>;
}
