import React from 'react';
import { formatBif as bif } from '../data.js';

export default function AnalyticsPage({ activity, period, onPeriodChange }) {
  const items = period === 'week' ? activity.filter(item => /today|yesterday|just now/i.test(item.date)) : activity;
  const moneyIn = items.filter(item => item.amount > 0).reduce((sum, item) => sum + item.amount, 0);
  const moneyOut = items.filter(item => item.amount < 0).reduce((sum, item) => sum + Math.abs(item.amount), 0);
  const categories = items.filter(item => item.amount < 0).reduce((result, item) => {
    const category = item.kind === 'send' ? 'Transfers' : item.name === 'REGIDESO' ? 'Bills' : 'Shopping';
    result[category] = (result[category] || 0) + Math.abs(item.amount);
    return result;
  }, {});
  return <section className="analytics-page"><div className="section-heading"><div><span className="eyebrow">YOUR MONEY AT A GLANCE</span><h2>Analytics</h2></div><div className="analytics-period" role="group" aria-label="Analytics period">{['week', 'month'].map(value => <button key={value} className={period === value ? 'active' : ''} onClick={() => onPeriodChange(value)}>{value === 'week' ? 'Week' : 'Month'}</button>)}</div></div><p className="analytics-intro">A simple look at your recent money activity.</p><div className="analytics-summary"><article className="analytics-stat"><span>Money in</span><strong className="positive">{bif(moneyIn)}</strong><small>From recent activity</small></article><article className="analytics-stat"><span>Money out</span><strong>{bif(moneyOut)}</strong><small>Payments and transfers</small></article></div><section className="analytics-breakdown"><span className="eyebrow">SPENDING</span><h3>By category</h3>{Object.entries(categories).map(([name, amount]) => <div className="analytics-category" key={name}><div><strong>{name}</strong><b>{bif(amount)}</b></div><span className="analytics-track"><i style={{ width: `${moneyOut ? amount / moneyOut * 100 : 0}%` }} /></span></div>)}</section></section>;
}
