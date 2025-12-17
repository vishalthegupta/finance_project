import { useState, useEffect } from 'react';
import { loanTable } from '../db/db';
import { useLiveQuery } from 'dexie-react-hooks';

export const useLoan = () => {
  // Live query that automatically updates when data changes
  const loanList = useLiveQuery(() =>
    loanTable.orderBy('date').reverse().toArray()
  );

  // Add new loan entry
  const addLoan = async (loanData) => {
    try {
      const id = await loanTable.add({
        amount: parseFloat(loanData.amount),
        category: loanData.category,
        date: loanData.date || new Date().toISOString().split('T')[0],
        description: loanData.description || ''
      });
      return { success: true, id };
    } catch (error) {
      console.error('Error adding loan:', error);
      return { success: false, error: error.message };
    }
  };

  // Update existing loan entry
  const updateLoan = async (id, loanData) => {
    try {
      await loanTable.update(id, {
        amount: parseFloat(loanData.amount),
        category: loanData.category,
        date: loanData.date,
        description: loanData.description || ''
      });
      return { success: true };
    } catch (error) {
      console.error('Error updating loan:', error);
      return { success: false, error: error.message };
    }
  };

  // Delete loan entry
  const deleteLoan = async (id) => {
    try {
      await loanTable.delete(id);
      return { success: true };
    } catch (error) {
      console.error('Error deleting loan:', error);
      return { success: false, error: error.message };
    }
  };

  // Get total loans
  const getTotalLoan = async () => {
    try {
      const allLoans = await loanTable.toArray();
      return allLoans.reduce((sum, item) => sum + item.amount, 0);
    } catch (error) {
      console.error('Error calculating total loan:', error);
      return 0;
    }
  };

  // Get loans by category
  const getLoanByCategory = async () => {
    try {
      const allLoans = await loanTable.toArray();
      const categoryMap = {};

      allLoans.forEach(item => {
        if (!categoryMap[item.category]) {
          categoryMap[item.category] = 0;
        }
        categoryMap[item.category] += item.amount;
      });

      return categoryMap;
    } catch (error) {
      console.error('Error grouping loan by category:', error);
      return {};
    }
  };

  return {
    loanList,
    addLoan,
    updateLoan,
    deleteLoan,
    getTotalLoan,
    getLoanByCategory
  };
};
