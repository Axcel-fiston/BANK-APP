import React from 'react';

export default function AnalyticsDetailHeader({ title, back, month }) {
  return <div className="analytics-detail-header"><button className="analytics-back" type="button" onClick={back} aria-label="Back to analytics">←</button><div className="analytics-detail-title"><span>{title}</span><b> · Personal</b></div><strong>{month}</strong></div>;
}
