import React from 'react';
import FinancialOverview from '../components/FinancialOverview';
import { useInvestment } from '../hooks/InvestmentHooks';

const InvestmentOverview = () => {
  return (
    <FinancialOverview
      title="Investment Overview"
      totalHook="getTotalInvestment"
      totalLabel="Total Investments"
      category="investment"
      addPath="/add-investment"
      addButtonText="Add Investment"
      icon="📈"
      listHook={useInvestment()}
    />
  );
};

export default InvestmentOverview;