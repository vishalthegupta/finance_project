import React from 'react';
import FinancialOverview from '../components/FinancialOverview';
import { useExpense } from '../hooks/ExpenseHooks';

const ExpenseOverview = () => {
  return (
    <FinancialOverview
      title="Expense Overview"
      totalHook="getTotalExpense"
      totalLabel="Total Expenses"
      category="expense"
      addPath="/add-expense"
      addButtonText="Add Expense"
      icon="💸"
      listHook={useExpense()}
    />
  );
};

export default ExpenseOverview;