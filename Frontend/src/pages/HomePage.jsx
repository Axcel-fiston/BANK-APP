import React, { useState } from 'react';
import { formatBif as bif } from '../data.js';

function Activity({ items, onSelect }) {
  const [showAll, setShowAll] = useState(false);
  const visibleItems = showAll ? items : items.slice(0, 4);
  return <section className="activity-section" id="activity">
    <div className="section-heading"><div><span className="eyebrow">YOUR MONEY AT A GLANCE</span><h2>{showAll ? 'All activity' : 'Recent activity'}</h2></div><button className="text-button" onClick={() => setShowAll(value => !value)} aria-expanded={showAll}>{showAll ? 'Show recent' : 'See all'} <span>↗</span></button></div>
    <div className="activity-list">{visibleItems.map(item => <button className="transaction" type="button" key={item.reference} onClick={() => onSelect(item)} aria-label={`View ${item.detail.toLowerCase()} details for ${item.name}`}>
      <span className={`transaction-avatar ${item.color}`}>{item.initials}</span><span className="transaction-copy"><strong>{item.name}</strong><span>{item.date} <i className={`status-pill ${item.kind === 'request' ? 'requested' : 'done'}`}>{item.status}</i></span></span>
      <span className="transaction-amount"><strong className={item.kind === 'request' ? 'request-amount' : item.amount > 0 ? 'positive' : ''}>{item.kind === 'request' ? bif(item.amount) : `${item.amount > 0 ? '+ ' : '− '}${bif(Math.abs(item.amount))}`}</strong><span>{item.detail}</span></span>
    </button>)}</div>
  </section>;
}

export default function HomePage({ balance, balanceHidden, onToggleBalance, activity, onSelectTransaction, contacts, onPay, onNotify }) {
  return <div className="dashboard-grid">
    <section className="primary-column">
      <section className="balance-card" aria-label="Account balance"><div className="balance-top"><div><span className="card-label">YOUR TOTAL BALANCE</span><button className="eye-button" onClick={onToggleBalance} aria-label={balanceHidden ? 'Show balance' : 'Hide balance'}>◉</button></div><span className="balance-menu">···</span></div><div className="balance-amount"><span>{balanceHidden ? '••••••' : new Intl.NumberFormat('en-US').format(balance)}</span><span className="currency">BIF</span></div><div className="balance-foot"><span className="balance-note"><span className="live-dot" /> Available to use</span><button className="card-change add-money-link" onClick={() => onNotify('Add money will be set up with a payment partner.')}>＋ &nbsp;Add money</button></div><div className="card-decoration deco-one" /><div className="card-decoration deco-two" /></section>
      <Activity items={activity} onSelect={onSelectTransaction} />
    </section>
    <aside className="right-column">
      <section className="people-card"><div className="section-heading compact"><div><span className="eyebrow">YOUR PEOPLE</span><h2>Send again</h2></div><button className="round-add" aria-label="Pay or request from a contact" onClick={() => onPay()}>＋</button></div><div className="people-row">{contacts.map(person => <button className="person" key={person.phone} onClick={() => onPay(person)}><span className={`person-avatar ${person.color}`}>{person.name[0]}</span><span>{person.short}</span></button>)}</div></section>
      <section className="tip-card"><div className="tip-top"><span className="tip-spark">✳</span><span>GOOD TO KNOW</span></div><h3>Always check<br />who you’re paying.</h3><p>We’ll show the recipient’s name before you confirm a transfer.</p><button className="tip-link" onClick={() => onNotify('Always review the recipient and amount before confirming.')}>Got it <span>↗</span></button><div className="tip-shape" /></section>
      <section className="upcoming-card"><div className="section-heading compact"><div><span className="eyebrow">COMING UP</span><h2>Stay on top of it</h2></div><span className="calendar-icon">▦</span></div><div className="upcoming-item"><span className="upcoming-symbol">⌂</span><div><strong>Rent reminder</strong><span>Set a reminder for next month</span></div><button className="mini-arrow" onClick={() => onNotify('Reminders are coming soon.')} aria-label="Set rent reminder">↗</button></div></section>
      <div className="prototype-note"><span className="prototype-dot" /> Prototype · payments are simulated</div>
    </aside>
  </div>;
}
