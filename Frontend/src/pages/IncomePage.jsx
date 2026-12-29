import React, { useState } from 'react';
import { formatBif as bif } from '../data.js';
import AnalyticsDetailHeader from './AnalyticsDetailHeader.jsx';
import { dailyTotals, incomeCategories, monthLabel } from './analyticsData.js';

export default function IncomePage({ items, month, onBack }) {
  const [activeTab, setActiveTab] = useState('Category');
  const daily = dailyTotals(items, month, true);
  const total = daily.reduce((sum, value) => sum + value, 0);
  const maximum = Math.max(...daily, 1);
  const categories = Object.entries(incomeCategories(items)).sort((a, b) => b[1].amount - a[1].amount);
  const received = items.filter(item => item.amount > 0 && item.kind !== 'request');
  const sources = received.reduce((result, item) => { result[item.name] = result[item.name] || { amount: 0, count: 0 }; result[item.name].amount += item.amount; result[item.name].count += 1; return result; }, {});
  const rows = activeTab === 'Category' ? categories.map(([name, data]) => ({ name, ...data })) : activeTab === 'Merchant' ? Object.entries(sources).map(([name, data]) => ({ name, ...data })).sort((a, b) => b.amount - a.amount) : activeTab === 'Transaction' ? received.map(item => ({ name: item.name, amount: item.amount, count: 1, date: item.date })) : [{ name: 'Personal account', amount: total, count: received.length }];
  return <section className="analytics-detail-page">
    <AnalyticsDetailHeader title="Income" month={monthLabel(month)} back={onBack} />
    <div className="analytics-detail-summary"><span>Income · Personal</span><strong>{bif(total)}</strong><small className="detail-income-text">▲ Money received this month</small></div>
    <article className="analytics-detail-card"><h2>Income over time</h2><div className="analytics-income-chart" role="img" aria-label="Daily income"><div className="analytics-income-grid">{[1, 2, 3, 4].map(number => <i key={number} />)}</div>{daily.map((value, index) => value > 0 && <span key={index} style={{ left: `${(index / daily.length) * 100}%`, height: `${Math.max(4, value / maximum * 87)}%` }} />)}<div className="analytics-detail-axis"><span>1 {monthLabel(month).slice(0, 3)}</span><span>{daily.length} {monthLabel(month).slice(0, 3)}</span></div></div></article>
    <h2 className="analytics-detail-section-title">Money in <b>+ {bif(total)}</b></h2>
    <div className="analytics-detail-tabs">{['Category', 'Merchant', 'Transaction', 'Account'].map(tab => <button type="button" className={activeTab === tab ? 'selected' : ''} key={tab} onClick={() => setActiveTab(tab)}>{tab}</button>)}</div>
    <article className="analytics-detail-card analytics-detail-list">{rows.length ? rows.map((row, index) => <div className="analytics-detail-row" key={`${row.name}-${index}`}><span className="analytics-detail-symbol income">{activeTab === 'Account' ? '◉' : '↔'}</span><div><strong>{row.name}</strong><small>{row.date || `${row.count} transaction${row.count === 1 ? '' : 's'}`}</small></div><b className="detail-income-text">+ {bif(row.amount)}{activeTab !== 'Transaction' && <small>{total ? `${Math.round(row.amount / total * 100)}%` : '0%'}</small>}</b></div>) : <p className="analytics-empty">No income recorded this month.</p>}</article>
  </section>;
}
