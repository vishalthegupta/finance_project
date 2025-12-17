import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { categoryColors } from '../config/colors';


const FinancialOverview = ({
  title,
  totalHook,
  totalLabel,
  category = 'income',
  addPath,
  addButtonText,
  icon = '💰',
  listHook
}) => {
  const navigate = useNavigate();
  const { [totalHook]: getTotal, ...rest } = listHook;
  const [total, setTotal] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      const totalAmount = await getTotal();
      setTotal(totalAmount);
      // Try to get the list for counting entries
      let list = rest[Object.keys(rest).find(k => k.endsWith('List'))];
      setCount(Array.isArray(list) ? list.length : 0);
    };
    fetchData();
  }, [getTotal, rest]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const currentColor = categoryColors[category.toLowerCase()] || categoryColors.income;

  return (
    <div className="w-full px-4 py-6">
      <div
        className={`w-full bg-gradient-to-br ${currentColor.bgGradient} rounded-xl shadow-lg p-4 md:p-8 flex flex-col md:flex-row items-start justify-between gap-4 md:gap-6 text-white mb-4`}
        style={{ height: 'auto', maxWidth: '900px', margin: '0 auto' }}
      >
        <div className="flex items-start gap-3 md:gap-4 flex-1 min-w-0">
          <div className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/20 shadow-md">
            <span className="text-3xl md:text-4xl">{icon}</span>
          </div>
          <div className="min-w-0 text-left">
            <div className="text-sm md:text-md opacity-80 mt-1 truncate">{totalLabel}</div>
            <div className="text-2xl md:text-3xl font-extrabold mt-2 truncate">{formatCurrency(total)}</div>
          </div>
        </div>
        <div className="flex flex-col items-start gap-1">
          <div className="text-xs md:text-sm font-medium tracking-wide bg-white/20 px-3 md:px-4 py-1 rounded-full">
            {count} {count < 1 ? 'Record' : 'Records'}
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-6">
        <button
          onClick={() => navigate(addPath)}
          className={`px-5 md:px-6 py-2 md:py-2.5 rounded-md shadow-md font-semibold text-sm md:text-md transition-colors duration-200 text-white ${currentColor.button}`}
        >
          <span className="mr-1">➕</span>{addButtonText}
        </button>
      </div>
    </div>
  );
};

export default FinancialOverview;