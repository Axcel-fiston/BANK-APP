import React from 'react';
import { formatBif as bif } from '../data.js';
import AnalyticsDetailHeader from './AnalyticsDetailHeader.jsx';

export default function AssetsPage({ balance, onBack }) {
  return <section className="analytics-detail-page">
    <AnalyticsDetailHeader title="Total assets" month="Personal account" back={onBack} />
    <div className="analytics-detail-summary"><span>Available balance · Personal</span><strong>{bif(Math.max(0, balance))}</strong><small className="detail-income-text">Cash in your Mobi account</small></div>
    <article className="analytics-detail-card analytics-assets-detail"><div className="analytics-assets-large-donut"><div><span>Total assets</span><strong>{bif(Math.max(0, balance))}</strong></div></div><div className="analytics-detail-row"><span className="analytics-detail-symbol income">●</span><div><strong>Cash</strong><small>Available account balance</small></div><b>{bif(Math.max(0, balance))}<small>100%</small></b></div></article>
    <p className="analytics-budget-note">Your asset summary reflects the balance available in this account.</p>
  </section>;
}
