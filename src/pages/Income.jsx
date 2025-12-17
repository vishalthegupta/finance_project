import React from 'react';
import { useIncome } from '../hooks/IncomeHooks';
import IncomeOverview from './IncomeOverview';
import FinancialRecordsList from '../components/FinancialRecordsList';


const Income = () => {
  const { incomeList, deleteIncome, updateIncome } = useIncome();


  const categories = ['Salary', 'Freelance', 'Investment', 'Business', 'Gift', 'Other'];

  const formatCurrency = (amount) => {
    return `${parseFloat(amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Income Tracker</h1>

      {/* Add Income Button and Total Income */}
      <IncomeOverview />

      {/* Income List */}
      <FinancialRecordsList
        data={incomeList?.map(item => ({ ...item, type: 'Income' })) || []}
        onEdit={updateIncome}
        onDelete={deleteIncome}
        categories={categories}
        showFilters={true}
        title="Income History"
      />
    </div>
  );
};

export default Income;
