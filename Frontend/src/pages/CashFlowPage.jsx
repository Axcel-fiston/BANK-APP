import React from 'react';
import { formatBif as bif } from '../data.js';
import AnalyticsDetailHeader from './AnalyticsDetailHeader.jsx';
import { incomeCategories, monthLabel, spendingCategories, totalsFor } from './analyticsData.js';

export default function CashFlowPage({ items, month, onBack }) {
  const { income, spent } = totalsFor(items);
  const net = income - spent;
  const max = Math.max(income, spent, 1);
  const incomeRows = Object.entries(incomeCategories(items)).sort((a, b) => b[1].amount - a[1].amount);
  const spendingRows = Object.entries(spendingCategories(items)).sort((a, b) => b[1].amount - a[1].amount);
  return <section className="analytics-detail-page">
    <AnalyticsDetailHeader title="Net cash flow" month={monthLabel(month)} back={onBack} />
    <div className="analytics-detail-summary"><span>Net cash flow · Personal</span><strong className={net < 0 ? 'detail-negative' : 'detail-income-text'}>{net < 0 ? '− ' : '+ '}{bif(Math.abs(net))}</strong><small><i className="detail-income-text">● {bif(income)}</i> &nbsp; <i className="detail-negative">● {bif(spent)}</i> · This month</small></div>
    <article className="analytics-detail-card"><h2>Money in and out</h2><div className="analytics-cashflow-chart"><div className="cashflow-grid">{[1, 2, 3].map(n => <i key={n} />)}</div><div className="cashflow-column"><span className="income-column" style={{ height: `${income / max * 88}%` }} /><span className="spending-column" style={{ height: `${spent / max * 88}%` }} /></div><div className="cashflow-axis"><span>Income</span><span>Spent</span></div></div></article>
    <h2 className="analytics-detail-section-title">Money in <b className="detail-income-text">+ {bif(income)}</b></h2>
    <article className="analytics-detail-card analytics-detail-list">{incomeRows.length ? incomeRows.map(([name, data]) => <div className="analytics-detail-row" key={name}><span className="analytics-detail-symbol income">↔</span><div><strong>{name}</strong><small>{data.count} transaction{data.count === 1 ? '' : 's'}</small></div><b className="detail-income-text">+ {bif(data.amount)}</b></div>) : <p className="analytics-empty">No income recorded this month.</p>}</article>
    <h2 className="analytics-detail-section-title">Money out <b>− {bif(spent)}</b></h2>
    <article className="analytics-detail-card analytics-detail-list">{spendingRows.length ? spendingRows.map(([name, data]) => <div className="analytics-detail-row" key={name}><span className="analytics-detail-symbol">↔</span><div><strong>{name}</strong><small>{data.count} transaction{data.count === 1 ? '' : 's'}</small></div><b className="detail-negative">− {bif(data.amount)}</b></div>) : <p className="analytics-empty">No spending recorded this month.</p>}</article>
  </section>;
}
