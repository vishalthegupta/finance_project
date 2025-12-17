import { useState, useEffect } from 'react';
import { incomeTable } from '../db/db';
import { useLiveQuery } from 'dexie-react-hooks';

export const useIncome = () => {
  // Live query that automatically updates when data changes
  const incomeList = useLiveQuery(() => 
    incomeTable.orderBy('date').reverse().toArray()
  );

  // Add new income entry
  const addIncome = async (incomeData) => {
    try {
      const id = await incomeTable.add({
        amount: parseFloat(incomeData.amount),
        category: incomeData.category,
        date: incomeData.date || new Date().toISOString().split('T')[0],
        description: incomeData.description || ''
      });
      return { success: true, id };
    } catch (error) {
      console.error('Error adding income:', error);
      return { success: false, error: error.message };
    }
  };

  // Update existing income entry
  const updateIncome = async (id, incomeData) => {
    try {
      await incomeTable.update(id, {
        amount: parseFloat(incomeData.amount),
        category: incomeData.category,
        date: incomeData.date,
        description: incomeData.description || ''
      });
      return { success: true };
    } catch (error) {
      console.error('Error updating income:', error);
      return { success: false, error: error.message };
    }
  };

  // Delete income entry
  const deleteIncome = async (id) => {
    try {
      await incomeTable.delete(id);
      return { success: true };
    } catch (error) {
      console.error('Error deleting income:', error);
      return { success: false, error: error.message };
    }
  };

  // Get total income
  const getTotalIncome = async () => {
    try {
      const allIncome = await incomeTable.toArray();
      return allIncome.reduce((sum, item) => sum + item.amount, 0);
    } catch (error) {
      console.error('Error calculating total income:', error);
      return 0;
    }
  };

  // Get income by category
  const getIncomeByCategory = async () => {
    try {
      const allIncome = await incomeTable.toArray();
      const categoryMap = {};
      
      allIncome.forEach(item => {
        if (!categoryMap[item.category]) {
          categoryMap[item.category] = 0;
        }
        categoryMap[item.category] += item.amount;
      });
      
      return categoryMap;
    } catch (error) {
      console.error('Error grouping income by category:', error);
      return {};
    }
  };

  return {
    incomeList,
    addIncome,
    updateIncome,
    deleteIncome,
    getTotalIncome,
    getIncomeByCategory
  };
};
