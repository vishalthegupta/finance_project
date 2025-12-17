import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { MdEdit, MdDelete } from 'react-icons/md';
import FilterModal from './FilterModal';
import { getColorName, categoryColors } from '../config/colors';

const FinancialRecordsList = ({ 
  data = [],
  onEdit,
  onDelete, 
  categories,
  showFilters = false,
  maxRecords = null,
  title
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    date: '',
    description: '',
    paymentMode: ''
  });
  const [showAllRecords, setShowAllRecords] = useState(false);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [filters, setFilters] = useState({});

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  // Get records - simplified to just use data prop
  const getRecords = () => {
    return data || [];
  };

  // Apply filters to records
  const getFilteredRecords = () => {
    let filtered = getRecords();

    if (!showFilters) return filtered;

    // Apply category filter
    if (filters.category) {
      filtered = filtered.filter(record => 
        record.type.toLowerCase() === filters.category.toLowerCase() || record.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    // Apply date range filter
    if (filters.startDate) {
      filtered = filtered.filter(record => new Date(record.date) >= new Date(filters.startDate));
    }
    if (filters.endDate) {
      filtered = filtered.filter(record => new Date(record.date) <= new Date(filters.endDate));
    }

    // Apply payment mode filter (only for expenses)
    if (filters.paymentMode) {
      filtered = filtered.filter(record => {
        if (record.type !== 'Expense') return true;
        return record.paymentMode === filters.paymentMode;
      });
    }

    // Apply amount range filter
    if (filters.minAmount) {
      filtered = filtered.filter(record => record.amount >= parseFloat(filters.minAmount));
    }
    if (filters.maxAmount) {
      filtered = filtered.filter(record => record.amount <= parseFloat(filters.maxAmount));
    }

    return filtered;
  };

  const handleDelete = async (id, recordType) => {
    toast((t) => (
      <div>
        <p>Are you sure you want to delete this {recordType.toLowerCase()} entry?</p>
        <div className="flex justify-end space-x-2 mt-2">
          <button
            onClick={async () => {
              await onDelete(id);
              toast.dismiss(t.id);
              toast.success(`${recordType} deleted successfully!`);
            }}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
          >
            No
          </button>
        </div>
      </div>
    ));
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    setFormData({
      amount: record.amount,
      category: record.category,
      date: record.date,
      description: record.description,
      paymentMode: record.paymentMode || ''
    });
    setIsModalOpen(true);
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.category) {
      toast.error('Please fill in amount and category');
      return;
    }

    const result = await onEdit(editingRecord.id, {
      ...formData,
      amount: parseFloat(formData.amount)
    });

    if (result.success) {
      setIsModalOpen(false);
      setEditingRecord(null);
      setFormData({ amount: '', category: '', date: '', description: '', paymentMode: '' });
      toast.success(`${editingRecord.type} updated successfully!`);
    } else {
      toast.error(`Error updating ${editingRecord.type.toLowerCase()}: ` + result.error);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingRecord(null);
    setFormData({ amount: '', category: '', date: '', description: '', paymentMode: '' });
  };

  const applyFilters = (newFilters) => {
    setFilters(newFilters);
  };

  const toggleShowAll = () => {
    setShowAllRecords(prev => !prev);
  };

  const filteredRecords = getFilteredRecords();
  const displayedRecords = maxRecords && !showAllRecords 
    ? filteredRecords.slice(0, maxRecords) 
    : filteredRecords;

  return (
    <>
      {/* Records List */}
      <div className="bg-gray-200 rounded-lg shadow-md p-4 sm:p-6">
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-700">
              {title || 'Financial Records'}
            </h2>
            {showFilters && Object.values(filters).some(filter => filter) && (
              <p className="text-sm text-gray-600 mt-1">
                {filteredRecords.length} of {getRecords().length} records
              </p>
            )}
          </div>
          {showFilters && (
            <div className="flex space-x-2">
              {Object.values(filters).some(filter => filter) && (
                <button
                  onClick={() => setFilters({})}
                  className={`px-4 py-2 ${categoryColors.app.secondary} text-white rounded-lg transition-colors duration-200 text-sm font-medium cursor-pointer`}
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => setFilterModalOpen(true)}
                className={`px-4 py-2 ${categoryColors.app.button} text-white rounded-lg transition-colors duration-200 text-sm font-medium`}
              >
                Filter
              </button>
            </div>
          )}
        </div>

        {/* Filter Modal */}
        {showFilters && (
          <FilterModal
            isOpen={filterModalOpen}
            onClose={() => setFilterModalOpen(false)}
            onApply={applyFilters}
          />
        )}

        {!displayedRecords || displayedRecords.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="text-lg">No records found</p>
            <p className="text-sm mt-2">Add some financial records to see them here</p>
          </div>
        ) : (
          <div className="space-y-3">
            {displayedRecords.map((record, index) => (
              <div key={`${record.type}-${record.id || index}`} 
                   className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center justify-between">
                  {/* Left Section - Amount and Date */}
                  <div className="flex-1">
                    <div className={`text-xl font-bold text-${record.color || getColorName(record.type)}-600`}>
                      {formatCurrency(record.amount)}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      {new Date(record.date).toLocaleDateString('en-IN', { 
                        day: 'numeric', 
                        month: 'short', 
                        year: 'numeric' 
                      })}
                    </div>
                    {record.description && (
                      <div className="text-sm text-gray-600 mt-1 truncate">
                        {record.description}
                      </div>
                    )}
                  </div>

                  {/* Right Section - Category and Type */}
                  <div className="flex flex-col items-end space-y-2">
                    {/* Type Badge */}
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold text-white bg-${record.color || getColorName(record.type)}-500`}>
                      {record.type}
                    </span>

                    {/* Category */}
                    {record.category && (
                      <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {record.category}
                      </span>
                    )}

                    {/* Payment Mode for Expenses */}
                    {record.type === 'Expense' && record.paymentMode && (
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {record.paymentMode}
                      </span>
                    )}

                    {/* Action Buttons */}
                    {onEdit && onDelete && (
                      <div className="flex space-x-2 mt-2">
                        <button
                          onClick={() => handleEdit(record)}
                          className="text-blue-500 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 p-2 rounded-full transition-colors"
                          title="Edit"
                        >
                          <MdEdit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(record.id, record.type)}
                          className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-2 rounded-full transition-colors"
                          title="Delete"
                        >
                          <MdDelete size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Show All Button */}
            {maxRecords && filteredRecords.length > maxRecords && (
              <div className="text-center mt-6">
                <button
                  onClick={toggleShowAll}
                  className={`px-6 py-3 ${categoryColors.app.button} text-white rounded-lg transition-colors duration-200 font-medium hover:shadow-md cursor-pointer`}
                >
                  {showAllRecords ? 'Show Less' : `Show All (${filteredRecords.length} records)`}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {isModalOpen && onEdit && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-50 rounded-lg p-4 sm:p-6 w-full max-w-md mx-4">
            <h3 className="text-lg sm:text-xl font-semibold mb-4">Edit {editingRecord?.type}</h3>
            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount *
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select category</option>
                  {categories?.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {editingRecord?.type === 'Expense' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payment Mode
                  </label>
                  <select
                    value={formData.paymentMode}
                    onChange={(e) => setFormData({ ...formData, paymentMode: e.target.value })}
                    className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select payment mode</option>
                    <option value="Cash">Cash</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="Debit Card">Debit Card</option>
                    <option value="UPI">UPI</option>
                    <option value="Net Banking">Net Banking</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="3"
                />
              </div>

              <div className="flex justify-end space-x-3 mt-4 sm:mt-6">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-3 sm:px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Update {editingRecord?.type}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default FinancialRecordsList;