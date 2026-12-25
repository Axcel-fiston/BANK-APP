import React, { useEffect, useState } from 'react';
import { contacts, formatBif } from '../data.js';

export default function RequestModal({ open, onClose, onCreateRequest, initialAmount, initialRecipient }) {
  const [step, setStep] = useState('recipient');
  const [recipient, setRecipient] = useState(null);
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [requestId, setRequestId] = useState('');
  const [copyMessage, setCopyMessage] = useState('');

  useEffect(() => {
    if (!open) return;
    setAmount(initialAmount ? String(initialAmount) : '');
    setRecipient(initialRecipient || null);
    setPhone(initialRecipient?.phone || '');
    setStep(initialRecipient ? 'details' : 'recipient');
    setNote('');
    setRequestId('');
    setCopyMessage('');
  }, [open, initialAmount, initialRecipient]);

  if (!open) return null;

  const amountNumber = Math.max(0, Math.floor(Number(amount) || 0));
  const currentStep = ['recipient', 'details', 'review'].indexOf(step);
  const digits = phone.replace(/\D/g, '');
  const localDigits = digits.startsWith('257') ? digits.slice(3) : digits;
  const validPhone = localDigits.length === 8;

  const close = () => {
    setStep('recipient');
    setRecipient(null);
    setPhone('');
    setAmount('');
    setNote('');
    setRequestId('');
    setCopyMessage('');
    onClose();
  };

  const selectRecipient = person => {
    setRecipient(person);
    setPhone(person.phone);
    setStep('details');
  };

  const continueWithPhone = () => {
    if (!validPhone) return;
    setRecipient({
      name: 'New recipient',
      phone: `+257 ${localDigits.slice(0, 2)} ${localDigits.slice(2, 4)} ${localDigits.slice(4, 6)} ${localDigits.slice(6)}`,
    });
    setStep('details');
  };

  const createRequest = () => {
    if (!recipient || amountNumber < 1) return;
    const reference = `MBR-${Math.floor(100000 + Math.random() * 900000)}`;
    setRequestId(reference);
    onCreateRequest({ recipient, amount: amountNumber, note, reference });
    setStep('success');
  };

  const copyRequest = async () => {
    const requestText = `Mobi demo request: Aline is requesting ${formatBif(amountNumber)} from ${recipient.name}${note ? ` for: ${note}` : ''}. Reference: ${requestId}.`;
    try {
      await navigator.clipboard.writeText(requestText);
      setCopyMessage('Request details copied.');
    } catch {
      setCopyMessage('Clipboard access is unavailable in this browser.');
    }
  };

  return <div className="modal-backdrop open" aria-hidden="false" onMouseDown={event => { if (event.target === event.currentTarget) close(); }}>
    <section className="send-modal" role="dialog" aria-modal="true" aria-labelledby="request-title">
      <button className="modal-close" aria-label="Close request money" onClick={close}>×</button>
      {step !== 'success' && <div className="modal-progress">{[0, 1, 2].map(index => <span key={index} className={`progress-step${index === currentStep ? ' current' : ''}${index < currentStep ? ' complete' : ''}`} />)}</div>}

      {step === 'recipient' && <div className="modal-view active">
        <span className="eyebrow">REQUEST MONEY · CHOOSE PERSON</span>
        <h2 id="request-title">Who do you<br />want to ask?</h2>
        <p className="modal-subtitle">Choose someone you know or enter their number.</p>
        <label className="field-label" htmlFor="request-phone">Recipient phone number</label>
        <div className="input-wrap"><span className="input-icon">⌕</span><input id="request-phone" type="tel" inputMode="tel" placeholder="+257 79 00 00 00" autoComplete="tel" value={phone} onChange={event => setPhone(event.target.value)} /><span className="input-country">BI</span></div>
        <div className="suggestions">{contacts.slice(0, 2).map(person => <button className="suggestion" key={person.phone} onClick={() => selectRecipient(person)}><span className={`person-avatar small ${person.color}`}>{person.name[0]}</span><span><strong>{person.name}</strong><small>{person.phone}</small></span><span className="suggestion-arrow">↗</span></button>)}</div>
        <button className="primary-button" onClick={continueWithPhone} disabled={!validPhone}>Continue <span>→</span></button>
      </div>}

      {step === 'details' && <div className="modal-view active">
        <span className="eyebrow">REQUEST MONEY · DETAILS</span>
        <h2>How much do<br />you need?</h2>
        <div className="selected-recipient"><span className={`person-avatar selected-avatar ${recipient?.color || ''}`}>{recipient?.name?.[0] || '?'}</span><span><strong>{recipient?.name}</strong><small>{recipient?.phone}</small></span><button onClick={() => setStep('recipient')}>Change</button></div>
        <label className="field-label" htmlFor="request-amount">Amount</label>
        <div className="amount-input"><input id="request-amount" inputMode="numeric" type="number" min="1" placeholder="0" value={amount} onChange={event => setAmount(event.target.value)} /><span>BIF</span></div>
        <label className="field-label request-note-label" htmlFor="request-note">Add a note <span>Optional</span></label>
        <textarea className="request-note" id="request-note" maxLength={80} placeholder="What’s it for?" value={note} onChange={event => setNote(event.target.value)} />
        <button className="primary-button" onClick={() => setStep('review')} disabled={amountNumber < 1}>Review request <span>→</span></button>
      </div>}

      {step === 'review' && <div className="modal-view active">
        <span className="eyebrow">REQUEST MONEY · REVIEW</span>
        <h2>Check your<br />request.</h2>
        <div className="review-recipient"><span className={`person-avatar selected-avatar ${recipient?.color || ''}`}>{recipient?.name?.[0] || '?'}</span><span><small>You’re requesting from</small><strong>{recipient?.name}</strong><small>{recipient?.phone}</small></span></div>
        <div className="review-box"><div><span>Amount requested</span><strong>{formatBif(amountNumber)}</strong></div>{note && <div><span>Note</span><strong className="request-review-note">{note}</strong></div>}</div>
        <div className="confirm-hint"><span>ⓘ</span><p>This is a demo request. No message or notification will be sent.</p></div>
        <button className="primary-button" onClick={createRequest}>Create request <span>↗</span></button>
        <button className="back-button" onClick={() => setStep('details')}>← &nbsp;Go back</button>
      </div>}

      {step === 'success' && <div className="modal-view active success-view">
        <div className="success-check" aria-hidden="true">✓</div>
        <span className="eyebrow">REQUEST READY</span>
        <h2>Request created.<br />Nice and easy.</h2>
        <p className="success-copy">You’re asking <strong>{recipient?.name}</strong> for <strong>{formatBif(amountNumber)}</strong>.</p>
        <div className="receipt"><div><span>Request reference</span><strong>{requestId}</strong></div>{note && <div><span>Note</span><strong className="request-review-note">{note}</strong></div>}</div>
        <button className="secondary-button" onClick={copyRequest}>Copy request details <span>↗</span></button>
        {copyMessage && <p className="copy-message" role="status">{copyMessage}</p>}
        <button className="primary-button request-done" onClick={close}>Done <span>✓</span></button>
        <p className="prototype-disclaimer">Demo only — no request was sent.</p>
      </div>}
    </section>
  </div>;
}
