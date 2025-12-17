import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useIncome } from '../hooks/IncomeHooks';
import { useExpense } from '../hooks/ExpenseHooks';
import { useInvestment } from '../hooks/InvestmentHooks';
import { useLoan } from '../hooks/LoanHooks';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import FinancialRecordsList from '../components/FinancialRecordsList';
import { categoryColors } from '../config/colors';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const Home = () => {
  const navigate = useNavigate();

  // Use all hooks to get data
  const { incomeList, getTotalIncome } = useIncome();
  const { expenseList, getTotalExpense } = useExpense();
  const { investmentList, getTotalInvestment } = useInvestment();
  const { loanList, getTotalLoan } = useLoan();

  // State for totals
  const [totals, setTotals] = useState({
    income: 0,
    expense: 0,
    investment: 0,
    loan: 0
  });

  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const income = await getTotalIncome();
        const expense = await getTotalExpense();
        const investment = await getTotalInvestment();
        const loan = await getTotalLoan();

        setTotals({ income, expense, investment, loan });
      } catch (err) {
        console.error('Error loading data:', err);
        setError('Failed to load financial data. Please try again later.');
      }
    };

    loadData();
  }, [incomeList, expenseList, investmentList, loanList]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  if (error) {
    return <div className="text-red-500 text-center py-8">{error}</div>;
  }

  // Card data with navigation
  const cards = [
    {
      title: 'Income',
      amount: totals.income,
      bgColor: categoryColors.income.bgGradient,
      icon: '💰',
      path: '/income',
      count: incomeList?.length || 0
    },
    {
      title: 'Expense',
      amount: totals.expense,
      bgColor: categoryColors.expense.bgGradient,
      icon: '💸',
      path: '/expense',
      count: expenseList?.length || 0
    },
    {
      title: 'Investment',
      amount: totals.investment,
      bgColor: categoryColors.investment.bgGradient,
      icon: '📈',
      path: '/investment',
      count: investmentList?.length || 0
    },
    {
      title: 'Loan',
      amount: totals.loan,
      bgColor: categoryColors.loan.bgGradient,
      icon: '🏦',
      path: '/loan',
      count: loanList?.length || 0
    }
  ];

  const netWorth = totals.income + totals.investment - totals.expense - totals.loan;

  // Get current month's data for expense vs income chart
  const getCurrentMonthData = () => {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    
    const currentMonthIncomes = incomeList?.filter(item => {
      const itemDate = new Date(item.date);
      return itemDate.getMonth() === currentMonth && itemDate.getFullYear() === currentYear;
    }) || [];
    
    const currentMonthExpenses = expenseList?.filter(item => {
      const itemDate = new Date(item.date);
      return itemDate.getMonth() === currentMonth && itemDate.getFullYear() === currentYear;
    }) || [];
    
    const monthlyIncome = currentMonthIncomes.reduce((sum, item) => sum + item.amount, 0);
    const monthlyExpense = currentMonthExpenses.reduce((sum, item) => sum + item.amount, 0);
    
    return { monthlyIncome, monthlyExpense };
  };
  
  const { monthlyIncome, monthlyExpense } = getCurrentMonthData();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Financial Dashboard</h1>

      {/* Clickable Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {cards.map((card) => (
          <div
            key={card.title}
            onClick={() => navigate(card.path)}
            className={`bg-gradient-to-br ${card.bgColor} rounded-xl shadow-lg p-6 text-white cursor-pointer 
                       transform transition-all duration-200 hover:scale-105 hover:shadow-2xl`}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold opacity-90">{card.title}</h3>
              <span className="text-3xl">{card.icon}</span>
            </div>
            <p className="text-3xl font-bold mb-2">{formatCurrency(card.amount)}</p>
            <p className="text-sm opacity-80">{card.count} {card.count < 1 ? 'record' : 'records'}</p>
          </div>
        ))}
      </div>

      {/* Charts and Graphical Representation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        {/* Monthly Financial Overview with Bar Chart */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">This Month's Overview</h2>
          
          {/* Monthly Summary Cards */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className={`p-3 ${categoryColors.income.bgLight} rounded-lg`}>
              <div className="text-sm text-gray-600">Monthly Income</div>
              <div className={`text-lg font-bold ${categoryColors.income.text}`}>{formatCurrency(monthlyIncome)}</div>
            </div>
            <div className={`p-3 ${categoryColors.expense.bgLight} rounded-lg`}>
              <div className="text-sm text-gray-600">Monthly Expense</div>
              <div className={`text-lg font-bold ${categoryColors.expense.text}`}>{formatCurrency(monthlyExpense)}</div>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="relative h-64 max-w-sm mx-auto">
            <Bar
              data={{
                labels: ['Income', 'Expense'],
                datasets: [
                  {
                    label: 'Amount',
                    data: [monthlyIncome, monthlyExpense],
                    backgroundColor: [
                      'bg-teal-500', // green for income
                      'bg-rose-500', // red for expense
                    ],
                    borderColor: [
                      '#059669',
                      '#dc2626',
                    ],
                    borderWidth: 2,
                    borderRadius: 8,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: false,
                  },
                  tooltip: {
                    callbacks: {
                      label: function(context) {
                        return `${context.label}: ${formatCurrency(context.parsed.y)}`;
                      },
                    },
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: {
                      callback: function(value) {
                        return new Intl.NumberFormat('en-IN', {
                          style: 'currency',
                          currency: 'INR',
                          notation: 'compact'
                        }).format(value);
                      },
                    },
                  },
                },
              }}
            />
          </div>
          
          {/* Net Difference */}
          <div className="mt-4 p-3 rounded-lg ${monthlyIncome >= monthlyExpense ? 'bg-green-50' : 'bg-red-50'}">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Net Difference</span>
              <span className={`font-bold text-lg ${monthlyIncome >= monthlyExpense ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(monthlyIncome - monthlyExpense)}
              </span>
            </div>
          </div>
        </div>

        {/* Net Worth & Overall Distribution */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Financial Summary</h2>
          
          {/* Net Worth Card */}
          <div className="mb-6">
            <div className="flex justify-between items-center p-4 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-lg text-white">
              <span className="font-semibold text-lg">Net Worth</span>
              <span className="font-bold text-2xl">{formatCurrency(netWorth)}</span>
            </div>
          </div>
          
          {/* Overall Distribution */}
          <div className="space-y-3">
            <h3 className="text-lg font-medium text-gray-700 mb-3">Overall Distribution</h3>
            {[
              { label: 'Income', value: totals.income, color: categoryColors.income.bg, total: totals.income + totals.expense + totals.investment + totals.loan },
              { label: 'Investment', value: totals.investment, color: categoryColors.investment.bg, total: totals.income + totals.expense + totals.investment + totals.loan },
              { label: 'Expense', value: totals.expense, color: categoryColors.expense.bg, total: totals.income + totals.expense + totals.investment + totals.loan },
              { label: 'Loan', value: totals.loan, color: categoryColors.loan.bg, total: totals.income + totals.expense + totals.investment + totals.loan }
            ].map((item) => {
              const percentage = item.total > 0 ? (item.value / item.total * 100).toFixed(1) : 0;
              return (
                <div key={item.label}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{item.label}</span>
                    <div className="text-right">
                      <span className="text-sm text-gray-600">{percentage}%</span>
                      <div className="text-xs text-gray-500">{formatCurrency(item.value)}</div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`${item.color} h-3 rounded-full transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Records */}
      <FinancialRecordsList 
        data={[
          ...(incomeList?.map(item => ({ ...item, type: 'Income', color: categoryColors.income.color })) || []),
          ...(expenseList?.map(item => ({ ...item, type: 'Expense', color: categoryColors.expense.color })) || []),
          ...(investmentList?.map(item => ({ ...item, type: 'Investment', color: categoryColors.investment.color })) || []),
          ...(loanList?.map(item => ({ ...item, type: 'Loan', color: categoryColors.loan.color })) || [])
        ].sort((a, b) => new Date(b.date) - new Date(a.date))}
        showFilters={true}
        maxRecords={5}
        title="Recent Activity"
      />
    </div>
  );
};

export default Home;