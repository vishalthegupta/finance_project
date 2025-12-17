import React from 'react';
import { useLoan } from '../hooks/LoanHooks';
import { useNavigate } from 'react-router-dom';
import LoanOverview from './LoanOverview';
import FinancialRecordsList from '../components/FinancialRecordsList';
import toast from 'react-hot-toast';

const Loan = () => {
  const { loanList, deleteLoan, updateLoan } = useLoan();
  const navigate = useNavigate();

  const categories = ['Home Loan', 'Car Loan', 'Education Loan', 'Personal Loan', 'Other'];

  const formatCurrency = (amount) => {
    return `${parseFloat(amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Loan Tracker</h1>

      {/* Add Loan Button and Total Loan */}
      <LoanOverview />

      {/* Loan List */}
      <FinancialRecordsList
        data={loanList?.map(item => ({ ...item, type: 'Loan' })) || []}
        onEdit={updateLoan}
        onDelete={deleteLoan}
        categories={categories}
        showFilters={true}
        title="Loan History"
      />
    </div>
  );
};

export default Loan;
