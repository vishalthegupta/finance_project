import Dexie from 'dexie';

// Create a new Dexie database instance
export const db = new Dexie('FinanceDatabase');

try {
  // Define the database schema
  db.version(1).stores({
    income: '++id, amount, date, category, description',
    expense: '++id, amount, date, category, description, paymentMode',
    investment: '++id, amount, date, category, description',
    loan: '++id, amount, date, category, description',
  });
} catch (error) {
  console.error('Error initializing database schema:', error);
}

// Export the table for easy access
export const incomeTable = db.income;
export const expenseTable = db.expense;
export const investmentTable = db.investment;
export const loanTable = db.loan;
export const userTable = db.users;
