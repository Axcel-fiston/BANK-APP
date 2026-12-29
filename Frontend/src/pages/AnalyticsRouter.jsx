import React from 'react';
import SpendingPage from './SpendingPage.jsx';
import IncomePage from './IncomePage.jsx';
import CashFlowPage from './CashFlowPage.jsx';
import BudgetPage from './BudgetPage.jsx';
import AssetsPage from './AssetsPage.jsx';
import { monthTransactions } from './analyticsData.js';

export default function AnalyticsRouter({ detail, activity, month, balance, budget, onBack, onSaveBudget }) {
  const props = { items: monthTransactions(activity, month), month, onBack };
  if (detail === 'spending') return <SpendingPage {...props} />;
  if (detail === 'income') return <IncomePage {...props} />;
  if (detail === 'cashflow') return <CashFlowPage {...props} />;
  if (detail === 'assets') return <AssetsPage balance={balance} onBack={onBack} />;
  return <BudgetPage {...props} budget={budget} onSave={onSaveBudget} />;
}
