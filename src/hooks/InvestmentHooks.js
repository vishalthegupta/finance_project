import { useState, useEffect } from 'react';
import { investmentTable } from '../db/db';
import { useLiveQuery } from 'dexie-react-hooks';

export const useInvestment = () => {
  // Live query that automatically updates when data changes
  const investmentList = useLiveQuery(() =>
    investmentTable?.orderBy('date').reverse().toArray() || []
  );

  // Add new investment entry
  const addInvestment = async (investmentData) => {
    try {
      if (!investmentTable) {
        throw new Error('Investment table is not initialized.');
      }
      const id = await investmentTable.add({
        amount: parseFloat(investmentData.amount),
        category: investmentData.category,
        date: investmentData.date || new Date().toISOString().split('T')[0],
        description: investmentData.description || ''
      });
      return { success: true, id };
    } catch (error) {
      console.error('Error adding investment:', error);
      return { success: false, error: error.message };
    }
  };

  // Update existing investment entry
  const updateInvestment = async (id, investmentData) => {
    try {
      if (!investmentTable) {
        throw new Error('Investment table is not initialized.');
      }
      await investmentTable.update(id, {
        amount: parseFloat(investmentData.amount),
        category: investmentData.category,
        date: investmentData.date,
        description: investmentData.description || ''
      });
      return { success: true };
    } catch (error) {
      console.error('Error updating investment:', error);
      return { success: false, error: error.message };
    }
  };

  // Delete investment entry
  const deleteInvestment = async (id) => {
    try {
      if (!investmentTable) {
        throw new Error('Investment table is not initialized.');
      }
      await investmentTable.delete(id);
      return { success: true };
    } catch (error) {
      console.error('Error deleting investment:', error);
      return { success: false, error: error.message };
    }
  };

  // Get total investments
  const getTotalInvestment = async () => {
    try {
      if (!investmentTable) {
        throw new Error('Investment table is not initialized.');
      }
      const allInvestments = await investmentTable.toArray();
      return allInvestments.reduce((sum, item) => sum + item.amount, 0);
    } catch (error) {
      console.error('Error calculating total investment:', error);
      return 0;
    }
  };

  // Get investment by category
  const getInvestmentByCategory = async () => {
    try {
      if (!investmentTable) {
        throw new Error('Investment table is not initialized.');
      }
      const allInvestments = await investmentTable.toArray();
      const categoryMap = {};

      allInvestments.forEach(item => {
        if (!categoryMap[item.category]) {
          categoryMap[item.category] = 0;
        }
        categoryMap[item.category] += item.amount;
      });

      return categoryMap;
    } catch (error) {
      console.error('Error grouping investment by category:', error);
      return {};
    }
  };

  return {
    investmentList,
    addInvestment,
    updateInvestment,
    deleteInvestment,
    getTotalInvestment,
    getInvestmentByCategory
  };
};
