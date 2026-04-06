import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import apiClient from '../api/axios';
import { FinancialRecord, RecordType, Role } from '../types';
import { Trash2, Edit2, Plus, Filter, Calendar, TagsIcon, Search, RotateCcw } from 'lucide-react';
import RecordFormModal from '../components/RecordFormModal';
import { useAuthStore } from '../store/authStore';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { formatCurrencyWithSign } from '../utils/currency';

const RecordsPage = () => {
  const user = useAuthStore((state) => state.user);
  const [records, setRecords] = useState<FinancialRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    startDate: '',
    endDate: '',
    page: 0,
    size: 10,
  });
  const [totalPages, setTotalPages] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingRecord, setEditingRecord] = useState<FinancialRecord | null>(null);

  useEffect(() => {
    fetchRecords();
  }, [filters]);

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const params = {
        page: filters.page,
        size: filters.size,
        ...(filters.type && { type: filters.type }),
        ...(filters.category && { category: filters.category.trim() }),
        ...(filters.startDate && { startDate: filters.startDate }),
        ...(filters.endDate && { endDate: filters.endDate }),
      };

      const response = await apiClient.get('/records', { params });
      const pageData = response.data.data;
      
      setRecords(pageData.content || []);
      setTotalPages(pageData.totalPages || 1);
    } catch (error) {
      toast.error('Failed to fetch records');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRecord = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await apiClient.delete(`/records/${id}`);
        toast.success('Record deleted successfully');
        fetchRecords();
      } catch (error) {
        toast.error('Failed to delete record');
      }
    }
  };

  const handleCreateOrUpdateRecord = async (data: any) => {
    try {
      if (editingId) {
        await apiClient.put(`/records/${editingId}`, data);
        toast.success('Record updated successfully');
      } else {
        await apiClient.post('/records', data);
        toast.success('Record created successfully');
      }
      setEditingId(null);
      setEditingRecord(null);
      fetchRecords();
    } catch (error) {
      toast.error(editingId ? 'Failed to update record' : 'Failed to create record');
    }
  };

  const handleEditClick = (record: FinancialRecord) => {
    setEditingId(record.id);
    setEditingRecord(record);
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    setEditingId(null);
    setEditingRecord(null);
    setIsModalOpen(true);
  };

  const handleClearFilters = () => {
    setFilters({
      type: '',
      category: '',
      startDate: '',
      endDate: '',
      page: 0,
      size: 10,
    });
  };

  if (loading && records.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 lg:ml-0 mt-16 lg:mt-0 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">Financial Records</h1>
            <button
              onClick={handleAddClick}
              className="btn-primary flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <Plus size={22} /> Add New Record
            </button>
          </div>

          {/* Filters */}
          <div className="card mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500">
            <div className="flex items-center gap-2 mb-5">
              <Filter size={24} className="text-blue-600" />
              <h2 className="text-xl font-bold text-gray-800">Advanced Filters</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div className="relative">
                <label className="form-label flex items-center gap-2 mb-2">
                  <TagsIcon size={18} className="text-orange-500" />
                  Type
                </label>
                <select
                  className="input pl-10"
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value, page: 0 })}
                >
                  <option value="">All Types</option>
                  <option value={RecordType.INCOME}>💰 Income</option>
                  <option value={RecordType.EXPENSE}>💸 Expense</option>
                </select>
              </div>

              <div className="relative">
                <label className="form-label flex items-center gap-2 mb-2">
                  <Search size={18} className="text-green-500" />
                  Category
                </label>
                <input
                  type="text"
                  className="input pl-10"
                  placeholder="e.g., Food, Rent..."
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value, page: 0 })}
                />
              </div>

              <div className="relative">
                <label className="form-label flex items-center gap-2 mb-2">
                  <Calendar size={18} className="text-purple-500" />
                  Start Date
                </label>
                <input
                  type="date"
                  className="input pl-10"
                  value={filters.startDate}
                  max={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setFilters({ ...filters, startDate: e.target.value, page: 0 })}
                />
              </div>

              <div className="relative">
                <label className="form-label flex items-center gap-2 mb-2">
                  <Calendar size={18} className="text-red-500" />
                  End Date
                </label>
                <input
                  type="date"
                  className="input pl-10"
                  value={filters.endDate}
                  max={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setFilters({ ...filters, endDate: e.target.value, page: 0 })}
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                onClick={handleClearFilters}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-white hover:bg-gray-100 rounded-lg border border-gray-300 transition-colors duration-200"
              >
                <RotateCcw size={16} />
                Clear Filters
              </button>
            </div>
          </div>

          {/* Records Table */}
          <div className="card overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
                <tr>
                  <th className="text-left py-4 px-4 font-bold">📅 Date</th>
                  <th className="text-left py-4 px-4 font-bold">🏷️ Category</th>
                  <th className="text-left py-4 px-4 font-bold">💼 Type</th>
                  <th className="text-right py-4 px-4 font-bold">💰 Amount</th>
                  <th className="text-left py-4 px-4 font-bold">📝 Notes</th>
                  <th className="text-left py-4 px-4 font-bold">⚙️ Actions</th>
                </tr>
              </thead>
              <tbody>
                {records.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-gray-500">
                      <p className="text-lg">📭 No records found</p>
                      <p className="text-sm mt-1">Try adjusting your filters or add a new record</p>
                    </td>
                  </tr>
                ) : (
                  records.map((record) => (
                    <tr key={record.id} className="border-b hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-colors duration-150">
                      <td className="py-4 px-4 text-gray-700">{new Date(record.date).toLocaleDateString()}</td>
                      <td className="py-4 px-4">
                        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                          {record.category}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`badge ${record.type === RecordType.INCOME ? 'badge-income' : 'badge-expense'}`}>
                          {record.type}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right font-bold text-gray-800">
                        {formatCurrencyWithSign(record.amount, record.type)}
                      </td>
                      <td className="py-3 px-4">{record.notes || '-'}</td>
                      <td className="py-3 px-4">
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleEditClick(record)}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100 hover:shadow-md transition-all duration-200 transform hover:scale-110 group relative"
                            title="Edit Record"
                          >
                            <Edit2 size={18} />
                            <span className="absolute bottom-full mb-2 hidden group-hover:block bg-gray-800 text-white text-xs px-3 py-1 rounded whitespace-nowrap">
                              Edit
                            </span>
                          </button>
                          {user?.role === Role.ADMIN && (
                            <button
                              onClick={() => handleDeleteRecord(record.id)}
                              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-red-600 bg-red-50 hover:bg-red-100 hover:shadow-md transition-all duration-200 transform hover:scale-110 group relative"
                              title="Delete Record"
                            >
                              <Trash2 size={18} />
                              <span className="absolute bottom-full mb-2 hidden group-hover:block bg-gray-800 text-white text-xs px-3 py-1 rounded whitespace-nowrap">
                                Delete
                              </span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-6 flex justify-between items-center">
            <button
              className="btn-secondary"
              disabled={filters.page === 0}
              onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
            >
              Previous
            </button>
            <span className="text-gray-600">
              Page {filters.page + 1} of {totalPages}
            </span>
            <button
              className="btn-secondary"
              disabled={filters.page >= totalPages - 1}
              onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <RecordFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingId(null);
          setEditingRecord(null);
        }}
        onSubmit={handleCreateOrUpdateRecord}
        initialData={editingRecord || undefined}
        title={editingId ? 'Edit Record' : 'Add New Record'}
      />
    </div>
  );
};

export default RecordsPage;
