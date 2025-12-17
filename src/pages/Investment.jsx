import React from 'react';
import { useInvestment } from '../hooks/InvestmentHooks';
import { useNavigate } from 'react-router-dom';
import InvestmentOverview from './InvestmentOverview';
import FinancialRecordsList from '../components/FinancialRecordsList';
import toast from 'react-hot-toast';

const Investment = () => {
  const { investmentList, deleteInvestment, updateInvestment } = useInvestment();
  const navigate = useNavigate();

  const categories = ['Stocks', 'Bonds', 'Real Estate', 'Mutual Funds', 'Cryptocurrency', 'Other'];

  const formatCurrency = (amount) => {
    return `${parseFloat(amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Investment Tracker</h1>

      {/* Add Investment Button and Total Investment */}
      <InvestmentOverview />

      {/* Investment List */}
      <FinancialRecordsList
        data={investmentList?.map(item => ({ ...item, type: 'Investment' })) || []}
        onEdit={updateInvestment}
        onDelete={deleteInvestment}
        categories={categories}
        showFilters={true}
        title="Investment History"
      />
    </div>
  );
};

export default Investment;
