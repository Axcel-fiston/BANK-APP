import React from 'react';
import { formatBif } from '../data.js';

const directionLabels = {
  send: 'Sent to',
  received: 'Received from',
  request: 'Requested from',
  payment: 'Paid to',
};

const amountLabels = {
  send: 'Amount sent',
  received: 'Amount received',
  request: 'Amount requested',
  payment: 'Amount',
};

export default function TransactionDetailsModal({ transaction, onClose }) {
  if (!transaction) return null;

  const isRequest = transaction.kind === 'request';
  const amountLabel = amountLabels[transaction.kind] || 'Amount';
  const directionLabel = directionLabels[transaction.kind] || 'Transaction with';

  return <div className="modal-backdrop open" aria-hidden="false" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="send-modal" role="dialog" aria-modal="true" aria-labelledby="transaction-title">
      <button className="modal-close" aria-label="Close transaction details" onClick={onClose}>×</button>
      <div className="modal-view active details-view">
        <span className="eyebrow">ACTIVITY</span>
        <h2 id="transaction-title">{isRequest ? 'Request details' : 'Transaction details'}</h2>
        <div className="review-recipient">
          <span className={`person-avatar selected-avatar ${transaction.color || ''}`}>{transaction.initials}</span>
          <span><small>{directionLabel}</small><strong>{transaction.name}</strong><small>{transaction.status}</small></span>
        </div>
        <div className="review-box">
          <div><span>{amountLabel}</span><strong>{formatBif(Math.abs(transaction.amount))}</strong></div>
          <div><span>Type</span><strong>{transaction.detail}</strong></div>
          <div><span>Date</span><strong>{transaction.date}</strong></div>
          {transaction.kind !== 'request' && <div><span>Fee</span><strong>{transaction.fee ? formatBif(transaction.fee) : 'None'}</strong></div>}
          {transaction.note && <div><span>Note</span><strong className="detail-note">{transaction.note}</strong></div>}
          <div className="review-total"><span>Reference</span><strong>{transaction.reference}</strong></div>
        </div>
        {isRequest && <div className="confirm-hint"><span>ⓘ</span><p>This demo request was not delivered to the recipient.</p></div>}
        <button className="primary-button" onClick={onClose}>Done <span>✓</span></button>
      </div>
    </section>
  </div>;
}
