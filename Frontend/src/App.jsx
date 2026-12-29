import React, { useEffect, useRef, useState } from 'react';
import AmountComposer from './components/AmountComposer.jsx';
import RequestModal from './components/RequestModal.jsx';
import TransactionDetailsModal from './components/TransactionDetailsModal.jsx';
import HomePage from './pages/HomePage.jsx';
import AnalyticsPage from './pages/AnalyticsPage.jsx';
import AnalyticsRouter from './pages/AnalyticsRouter.jsx';
import { contacts, formatBif as bif } from './data.js';

const initialActivity = [
  { reference: 'MBI-250512', kind: 'payment', name: 'Maison du Café', initials: 'M', color: 'shop-avatar', date: 'Today · 10:42 AM', createdAt: new Date().toISOString(), status: 'Completed', amount: -12000, fee: 0, detail: 'Card payment' },
  { reference: 'MBI-250511', kind: 'received', name: 'Jean-Claude N.', initials: 'J', color: 'friend-avatar', date: 'Today · 9:18 AM', createdAt: new Date(Date.now() - 3600000).toISOString(), status: 'Completed', amount: 35000, fee: 0, detail: 'Money received' },
  { reference: 'MBI-250510', kind: 'payment', name: 'REGIDESO', initials: '⚡', color: 'bill-avatar', date: 'Yesterday · 4:06 PM', createdAt: new Date(Date.now() - 86400000).toISOString(), status: 'Completed', amount: -28500, fee: 0, detail: 'Bill payment' },
  { reference: 'MBI-250509', kind: 'send', name: 'Francine M.', initials: 'F', color: 'friend-avatar soft', date: 'Earlier this month', createdAt: new Date(Date.now() - 10 * 86400000).toISOString(), status: 'Completed', amount: -8000, fee: 500, detail: 'Money sent' },
];

const today = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date()).toUpperCase();

function Brand({ mobile = false }) {
  return <a className={`brand${mobile ? ' mobile-brand' : ''}`} href="#home" aria-label="Mobi home"><span className="brand-mark"><span /><span /><span /></span><span>mobi<span className="brand-period">.</span></span></a>;
}

function Sidebar() {
  return <aside className="sidebar" aria-label="Main navigation">
    <Brand />
    <div className="sidebar-label">MENU</div>
    <nav className="side-nav">
      <a className="nav-link active" href="#home"><span className="nav-icon">⌂</span>Home</a>
      <a className="nav-link" href="#activity"><span className="nav-icon">↔</span>Activity</a>
      <a className="nav-link" href="#cards"><span className="nav-icon">▤</span>Cards</a>
      <a className="nav-link" href="#profile"><span className="nav-icon">◉</span>Profile</a>
    </nav>
    <div className="sidebar-bottom">
      <div className="help-card"><span className="help-dot">?</span><div><strong>Need a hand?</strong><small>We’re here to help</small></div><span className="help-arrow">↗</span></div>
      <div className="side-profile"><div className="avatar avatar-you">A</div><div><strong>Aline N.</strong><small>Personal account</small></div><span className="more">···</span></div>
    </div>
  </aside>;
}

function SendModal({ open, onClose, balance, onSend, initialAmount, initialRecipient }) {
  const [step, setStep] = useState('recipient');
  const [recipient, setRecipient] = useState(null);
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [receipt, setReceipt] = useState('');
  const fee = Number(amount) > 0 ? 500 : 0;
  const amountNumber = Math.max(0, Math.floor(Number(amount) || 0));

  useEffect(() => {
    if (!open) return;
    setAmount(initialAmount ? String(initialAmount) : '');
    setRecipient(initialRecipient || null);
    setPhone(initialRecipient?.phone || '');
    setStep(initialRecipient ? (initialAmount ? 'review' : 'amount') : 'recipient');
  }, [open, initialAmount, initialRecipient]);

  if (!open) return null;

  const selectRecipient = person => {
    setRecipient(person);
    setPhone(person.phone);
    setStep(initialAmount ? 'review' : 'amount');
  };

  const acceptPhone = () => {
    const digits = phone.replace(/\D/g, '');
    const localDigits = digits.startsWith('257') ? digits.slice(3) : digits;
    if (localDigits.length !== 8) return;
    setRecipient({ name: 'New recipient', phone: `+257 ${localDigits.slice(0, 2)} ${localDigits.slice(2, 4)} ${localDigits.slice(4, 6)} ${localDigits.slice(6)}` });
    setStep(initialAmount ? 'review' : 'amount');
  };

  const submit = () => {
    if (!recipient || amountNumber < 1 || amountNumber + fee > balance) return;
    const reference = `MB-${Math.floor(100000 + Math.random() * 900000)}`;
    onSend({ recipient, amount: amountNumber, fee, reference });
    setReceipt(reference);
    setStep('success');
  };

  const close = () => {
    setStep('recipient');
    setRecipient(null);
    setPhone('');
    setAmount('');
    setReceipt('');
    onClose();
  };

  const currentStep = ['recipient', 'amount', 'review'].indexOf(step);
  const validPhone = (() => { const digits = phone.replace(/\D/g, ''); return (digits.startsWith('257') ? digits.slice(3) : digits).length === 8; })();

  return <div className="modal-backdrop open" aria-hidden="false" onMouseDown={event => { if (event.target === event.currentTarget) close(); }}>
    <section className="send-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button className="modal-close" aria-label="Close send money" onClick={close}>×</button>
      {step !== 'success' && <div className="modal-progress">{[0, 1, 2].map(index => <span key={index} className={`progress-step${index === currentStep ? ' current' : ''}${index < currentStep ? ' complete' : ''}`} />)}</div>}
      {step === 'recipient' && <div className="modal-view active">
        <span className="eyebrow">PAY · CHOOSE PERSON</span><h2 id="modal-title">Who are you<br />paying?</h2><p className="modal-subtitle">Choose someone you know or enter their number.</p>
        <label className="field-label" htmlFor="recipient-phone">Recipient phone number</label><div className="input-wrap"><span className="input-icon">⌕</span><input id="recipient-phone" type="tel" inputMode="tel" placeholder="+257 79 00 00 00" autoComplete="tel" value={phone} onChange={event => setPhone(event.target.value)} /><span className="input-country">BI</span></div>
        <div className="suggestions">{contacts.slice(0, 2).map(person => <button className="suggestion" key={person.phone} onClick={() => selectRecipient(person)}><span className={`person-avatar small ${person.color}`}>{person.name[0]}</span><span><strong>{person.name}</strong><small>{person.phone}</small></span><span className="suggestion-arrow">↗</span></button>)}</div>
        <button className="primary-button" onClick={acceptPhone} disabled={!validPhone}>Continue <span>→</span></button><div className="modal-safe">⌑ &nbsp;Your transfers are protected with a secure PIN.</div>
      </div>}
      {step === 'amount' && <div className="modal-view active">
        <span className="eyebrow">PAY · AMOUNT</span><h2>How much<br />do you want to send?</h2>
        <div className="selected-recipient"><span className={`person-avatar selected-avatar ${recipient?.color || ''}`}>{recipient?.name?.[0] || '?'}</span><span><strong>{recipient?.name}</strong><small>{recipient?.phone}</small></span><button onClick={() => setStep('recipient')}>Change</button></div>
        <label className="field-label" htmlFor="send-amount">Amount</label><div className="amount-input"><input id="send-amount" inputMode="numeric" type="number" min="1" placeholder="0" value={amount} onChange={event => setAmount(event.target.value)} /><span>BIF</span></div>
        <div className="fee-row"><span>Demo transfer fee</span><strong>{bif(fee)}</strong></div><div className="fee-row total-row"><span>Total you pay</span><strong>{bif(amountNumber + fee)}</strong></div>
        <button className="primary-button" onClick={() => setStep('review')} disabled={amountNumber < 1 || amountNumber + fee > balance}>{amountNumber + fee > balance ? 'Not enough balance' : <>Review transfer <span>→</span></>}</button><div className="modal-safe">Demo fee only. Real fees depend on the payment partner.</div>
      </div>}
      {step === 'review' && <div className="modal-view active">
        <span className="eyebrow">PAY · REVIEW</span><h2>Check everything<br />looks right.</h2>
        <div className="review-recipient"><span className={`person-avatar selected-avatar ${recipient?.color || ''}`}>{recipient?.name?.[0] || '?'}</span><span><small>You’re sending to</small><strong>{recipient?.name}</strong><small>{recipient?.phone}</small></span><button className="change-recipient" onClick={() => setStep('recipient')}>Change</button></div>
        <div className="review-box"><div><span>Amount</span><strong>{bif(amountNumber)}</strong></div><div><span>Demo transfer fee</span><strong>{bif(fee)}</strong></div><div className="review-total"><span>Total</span><strong>{bif(amountNumber + fee)}</strong></div></div>
        <div className="confirm-hint"><span>ⓘ</span><p>Transfers can’t be cancelled once completed. Please make sure the recipient is correct.</p></div>
        <button className="primary-button" onClick={submit}>Confirm and send <span>↗</span></button><button className="back-button" onClick={() => setStep('amount')}>← &nbsp;Go back</button>
      </div>}
      {step === 'success' && <div className="modal-view active success-view">
        <div className="success-check">✓</div><span className="eyebrow">TRANSFER COMPLETE</span><h2>Money sent.<br />Just like that.</h2><p className="success-copy">Your transfer to <strong>{recipient?.name}</strong> is complete.</p>
        <div className="receipt"><div><span>Amount sent</span><strong>{bif(amountNumber)}</strong></div><div><span>Reference</span><strong>{receipt}</strong></div></div><button className="primary-button" onClick={close}>Done <span>✓</span></button><p className="prototype-disclaimer">Demo only — no real money was moved.</p>
      </div>}
    </section>
  </div>;
}

export default function App() {
  const [balance, setBalance] = useState(248500);
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const [analyticsMonth, setAnalyticsMonth] = useState(new Date().toISOString().slice(0, 7));
  const [analyticsDetail, setAnalyticsDetail] = useState(null);
  const [monthlyBudget, setMonthlyBudget] = useState(() => Number(window.localStorage.getItem('mobi-monthly-budget')) || null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [sendOpen, setSendOpen] = useState(false);
  const [requestOpen, setRequestOpen] = useState(false);
  const [flowAmount, setFlowAmount] = useState(0);
  const [quickRecipient, setQuickRecipient] = useState(null);
  const [activity, setActivity] = useState(initialActivity);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const notify = message => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2400);
  };

  const send = ({ recipient, amount, fee, reference }) => {
    setBalance(current => current - amount - fee);
    setActivity(current => [{ reference, kind: 'send', name: recipient.name, initials: recipient.name[0], color: recipient.color || 'friend-avatar', date: 'Just now', createdAt: new Date().toISOString(), status: 'Completed', amount: -amount, fee, detail: 'Money sent' }, ...current]);
  };

  const addRequest = ({ recipient, amount, note, reference }) => {
    setActivity(current => [{ reference, kind: 'request', name: recipient.name, initials: recipient.name[0], color: recipient.color || 'friend-avatar', date: 'Just now', createdAt: new Date().toISOString(), status: 'Request created', amount, fee: 0, note, detail: note || 'Money requested' }, ...current]);
  };

  const openComposer = (recipient = null) => {
    setActiveNav('pay');
    setQuickRecipient(recipient);
    setComposerOpen(true);
  };

  const closePaymentFlow = () => {
    setComposerOpen(false);
    setSendOpen(false);
    setRequestOpen(false);
    setQuickRecipient(null);
    setActiveNav('home');
  };

  const continueFromComposer = (mode, amount) => {
    setFlowAmount(amount);
    setComposerOpen(false);
    if (mode === 'pay') {
      setRequestOpen(false);
      setSendOpen(true);
    } else {
      setSendOpen(false);
      setRequestOpen(true);
    }
  };


  return <div className="app-shell">
    <Sidebar />
    <main className="main-content" id="home">
      <header className={`topbar${activeNav === 'analytics' && analyticsDetail ? ' analytics-detail-topbar' : ''}`}><Brand mobile /><div className="greeting"><span className="eyebrow">{today}</span><h1>Good morning, Aline <span className="wave">✳</span></h1></div><div className="top-actions"><button className="desktop-pay-trigger" onClick={() => openComposer()}>Pay or request <span>↗</span></button><button className="icon-button notification" aria-label="Notifications" onClick={() => notify('You’re all caught up.')}>♧<i /></button><button className="avatar avatar-you top-avatar" aria-label="Your profile">A</button></div></header>
      {activeNav === 'analytics' ? analyticsDetail ? <AnalyticsRouter detail={analyticsDetail} activity={activity} month={analyticsMonth} balance={balance} budget={monthlyBudget} onBack={() => setAnalyticsDetail(null)} onSaveBudget={value => { setMonthlyBudget(value); if (value) window.localStorage.setItem('mobi-monthly-budget', String(value)); else window.localStorage.removeItem('mobi-monthly-budget'); setAnalyticsDetail(null); }} /> : <AnalyticsPage activity={activity} month={analyticsMonth} onMonthChange={setAnalyticsMonth} balance={balance} budget={monthlyBudget} onOpenDetail={setAnalyticsDetail} /> : <HomePage balance={balance} balanceHidden={balanceHidden} onToggleBalance={() => setBalanceHidden(hidden => !hidden)} activity={activity} onSelectTransaction={setSelectedTransaction} contacts={contacts} onPay={openComposer} onNotify={notify} />}
    </main>
    <nav className="mobile-nav" aria-label="Main navigation">
      <span className={`nav-active-bubble ${activeNav}`} aria-hidden="true" />
      <a className={`mobile-nav-item${activeNav === 'home' ? ' selected' : ''}`} href="#home" aria-label="Home" aria-current={activeNav === 'home' ? 'page' : undefined} onClick={closePaymentFlow}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3.5 10 8.5-7 8.5 7v10a1 1 0 0 1-1 1h-5v-6h-5v6h-5a1 1 0 0 1-1-1z" /></svg></a>
      <button className="mobile-send" onClick={() => openComposer()} aria-label="Pay or request money" aria-current={activeNav === 'pay' ? 'page' : undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></button>
      <a className={`mobile-nav-item${activeNav === 'analytics' ? ' selected' : ''}`} href="#analytics" aria-label="Analytics" aria-current={activeNav === 'analytics' ? 'page' : undefined} onClick={event => { event.preventDefault(); closePaymentFlow(); setAnalyticsDetail(null); setActiveNav('analytics'); }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5m0 14h16M8 15l3-4 3 2 5-7" /></svg></a>
    </nav>
    <AmountComposer open={composerOpen} onClose={closePaymentFlow} onContinue={continueFromComposer} onScan={() => notify('QR scanning will be connected later.')} />
    <SendModal open={sendOpen} onClose={closePaymentFlow} balance={balance} onSend={send} initialAmount={flowAmount} initialRecipient={quickRecipient} />
    <RequestModal open={requestOpen} onClose={closePaymentFlow} onCreateRequest={addRequest} initialAmount={flowAmount} initialRecipient={quickRecipient} />
    <TransactionDetailsModal transaction={selectedTransaction} onClose={() => setSelectedTransaction(null)} />
    {toast && <div className="toast show" role="status">{toast}</div>}
  </div>;
}
