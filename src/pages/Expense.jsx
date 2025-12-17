import React from 'react';
import { useExpense } from '../hooks/ExpenseHooks';
import { useNavigate } from 'react-router-dom';
import ExpenseOverview from './ExpenseOverview';
import FinancialRecordsList from '../components/FinancialRecordsList';
import toast from 'react-hot-toast';

const Expense = () => {
  const { expenseList, deleteExpense, updateExpense } = useExpense();
  const navigate = useNavigate();

  const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other'];

  const formatCurrency = (amount) => {
    return `${parseFloat(amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Expense Tracker</h1>

      {/* Add Expense Button and Total Expense */}
      <ExpenseOverview />

      {/* Expense List */}
      <FinancialRecordsList
        data={expenseList?.map(item => ({ ...item, type: 'Expense' })) || []}
        onEdit={updateExpense}
        onDelete={deleteExpense}
        categories={categories}
        showFilters={true}
        title="Expense History"
      />
    </div>
  );
};

export default Expense;
