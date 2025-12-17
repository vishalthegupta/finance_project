import { useState, useEffect } from 'react';
import { expenseTable } from '../db/db';
import { useLiveQuery } from 'dexie-react-hooks';

export const useExpense = () => {
  // Live query that automatically updates when data changes
  const expenseList = useLiveQuery(() =>
    expenseTable.orderBy('date').reverse().toArray()
  );

  // Add new expense entry
  const addExpense = async (expenseData) => {
    try {
      const id = await expenseTable.add({
        amount: parseFloat(expenseData.amount),
        category: expenseData.category,
        date: expenseData.date || new Date().toISOString().split('T')[0],
        description: expenseData.description || '',
        paymentMode: expenseData.paymentMode || ''
      });
      return { success: true, id };
    } catch (error) {
      console.error('Error adding expense:', error);
      return { success: false, error: error.message };
    }
  };

  // Update existing expense entry
  const updateExpense = async (id, expenseData) => {
    try {
      await expenseTable.update(id, {
        amount: parseFloat(expenseData.amount),
        category: expenseData.category,
        date: expenseData.date,
        description: expenseData.description || '',
        paymentMode: expenseData.paymentMode || ''
      });
      return { success: true };
    } catch (error) {
      console.error('Error updating expense:', error);
      return { success: false, error: error.message };
    }
  };

  // Delete expense entry
  const deleteExpense = async (id) => {
    try {
      await expenseTable.delete(id);
      return { success: true };
    } catch (error) {
      console.error('Error deleting expense:', error);
      return { success: false, error: error.message };
    }
  };

  // Get total expenses
  const getTotalExpense = async () => {
    try {
      const allExpenses = await expenseTable.toArray();
      return allExpenses.reduce((sum, item) => sum + item.amount, 0);
    } catch (error) {
      console.error('Error calculating total expense:', error);
      return 0;
    }
  };

  // Get expenses grouped by category
  const getExpenseByCategory = async () => {
    try {
      const allExpenses = await expenseTable.toArray();
      const categoryMap = {};

      allExpenses.forEach(item => {
        if (!categoryMap[item.category]) {
          categoryMap[item.category] = 0;
        }
        categoryMap[item.category] += item.amount;
      });

      return categoryMap;
    } catch (error) {
      console.error('Error grouping expense by category:', error);
      return {};
    }
  };

  return {
    expenseList,
    addExpense,
    updateExpense,
    deleteExpense,
    getTotalExpense,
    getExpenseByCategory
  };
};