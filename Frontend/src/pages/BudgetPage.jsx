import React, { useState } from 'react';
import { formatBif as bif } from '../data.js';
import AnalyticsDetailHeader from './AnalyticsDetailHeader.jsx';
import { monthLabel, totalsFor } from './analyticsData.js';

export default function BudgetPage({ items, month, budget, onSave, onBack }) {
  const [amount, setAmount] = useState(budget ? String(budget) : '');
  const { spent } = totalsFor(items);
  const limit = Number(amount) || 0;
  const remaining = limit ? Math.max(0, limit - spent) : 0;
  const percent = limit ? Math.min(100, spent / limit * 100) : 0;
  const daysLeft = Math.max(0, new Date(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0).getDate() - (month === new Date().toISOString().slice(0, 7) ? new Date().getDate() : 0));
  return <section className="analytics-detail-page">
    <AnalyticsDetailHeader title="Budget" month={monthLabel(month)} back={onBack} />
    <div className="analytics-detail-summary"><h1>Budget</h1><small className={limit && spent > limit ? 'detail-negative' : ''}>{limit && spent > limit ? '▲ Overspent' : 'Monthly spending limit'} · This month</small></div>
    <article className="analytics-budget-gauge"><div className="analytics-budget-ring" style={{ '--budget-progress': `${percent * 3.6}deg` }}><div><span>Left to spend</span><strong>{bif(remaining)}</strong><small>{limit ? `${Math.max(0, 100 - Math.round(percent))}% · ` : ''}{daysLeft} days left</small></div></div></article>
    <article className="analytics-detail-card analytics-budget-info"><label htmlFor="monthly-budget">Monthly budget</label><div className="analytics-budget-input"><input id="monthly-budget" type="number" min="0" step="1000" inputMode="numeric" placeholder="Enter amount" value={amount} onChange={event => setAmount(event.target.value)} /><span>BIF</span></div><div className="analytics-budget-summary-row"><span>Spent this month</span><b>− {bif(spent)}</b></div><div className="analytics-budget-summary-row"><span>Left to spend</span><b className={limit && spent > limit ? 'detail-negative' : ''}>{bif(remaining)}</b></div><button className="primary-button analytics-budget-save" onClick={() => onSave(limit || null)} disabled={!limit && !budget}>{limit ? 'Save budget' : budget ? 'Remove budget' : 'Set budget'} <span>→</span></button></article>
    <p className="analytics-budget-note">Your budget is a monthly guide. Set or change it any time.</p>
  </section>;
}
