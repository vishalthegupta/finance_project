import React from 'react';
import FinancialOverview from '../components/FinancialOverview';
import { useIncome } from '../hooks/IncomeHooks';

const IncomeOverview = () => {
  return (
    <FinancialOverview
      title="Income Overview"
      totalHook="getTotalIncome"
      totalLabel="Total Income"
      category="income"
      addPath="/add-income"
      addButtonText="Add Income"
      icon="💰"
      listHook={useIncome()}
    />
  );
};

export default IncomeOverview;