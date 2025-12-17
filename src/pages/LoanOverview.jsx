import React from 'react';
import FinancialOverview from '../components/FinancialOverview';
import { useLoan } from '../hooks/LoanHooks';

const LoanOverview = () => {
  return (
    <FinancialOverview
      title="Loan Overview"
      totalHook="getTotalLoan"
      totalLabel="Total Loans"
      category="loan"
      addPath="/add-loan"
      addButtonText="Add Loan"
      icon="🏦"
      listHook={useLoan()}
    />
  );
};

export default LoanOverview;