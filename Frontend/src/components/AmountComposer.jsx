import React, { useEffect, useState } from 'react';
import { formatBif } from '../data.js';

export default function AmountComposer({ open, onClose, onContinue, onScan }) {
  const [amount, setAmount] = useState('');
  const amountNumber = Math.max(0, Math.floor(Number(amount) || 0));

  useEffect(() => {
    if (open) setAmount('');
  }, [open]);

  if (!open) return null;

  const startFlow = mode => {
    if (amountNumber < 1) return;
    onContinue(mode, amountNumber);
  };

  return <div className="modal-backdrop composer-backdrop open" aria-hidden="false" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="send-modal amount-composer" role="dialog" aria-modal="true" aria-labelledby="composer-title">
      <button className="modal-close" aria-label="Close payment composer" onClick={onClose}>×</button>
      <button className="qr-scan-button" onClick={onScan}><span>▦</span> Scan QR</button>
      <span className="eyebrow">A SIMPLE WAY TO MOVE MONEY</span>
      <h2 id="composer-title">How much?</h2>
      <div className="composer-amount"><input aria-label="Amount in Burundian francs" inputMode="numeric" type="number" min="1" placeholder="0" value={amount} onChange={event => setAmount(event.target.value)} /><span>BIF</span></div>
      {amountNumber > 0 && <p className="composer-amount-hint">{formatBif(amountNumber)}</p>}
      <div className="composer-actions">
        <button className="primary-button" onClick={() => startFlow('pay')} disabled={amountNumber < 1}>Pay <span>↗</span></button>
        <button className="secondary-button composer-request" onClick={() => startFlow('request')} disabled={amountNumber < 1}>Request <span>↓</span></button>
      </div>
      <p className="composer-help">Choose a person or enter their phone number next.</p>
    </section>
  </div>;
}
