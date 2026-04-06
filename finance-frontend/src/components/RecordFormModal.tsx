import React, { useState, useEffect } from 'react';
import { FinancialRecord, RecordType } from '../types';
import { Trash2, Edit2 } from 'lucide-react';

interface RecordFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<FinancialRecord, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: FinancialRecord;
  title: string;
}

const RecordFormModal = ({ isOpen, onClose, onSubmit, initialData, title }: RecordFormModalProps) => {
  const [formData, setFormData] = useState({
    amount: initialData?.amount || '',
    type: initialData?.type || RecordType.INCOME,
    category: initialData?.category || '',
    date: initialData?.date || new Date().toISOString().split('T')[0],
    notes: initialData?.notes || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Update form data when initialData changes
  useEffect(() => {
    if (initialData) {
      setFormData({
        amount: initialData.amount || '',
        type: initialData.type || RecordType.INCOME,
        category: initialData.category || '',
        date: initialData.date || new Date().toISOString().split('T')[0],
        notes: initialData.notes || '',
      });
    } else {
      // Reset form for new record
      setFormData({
        amount: '',
        type: RecordType.INCOME,
        category: '',
        date: new Date().toISOString().split('T')[0],
        notes: '',
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.amount || parseFloat(formData.amount as any) <= 0) {
      newErrors.amount = 'Valid amount is required';
    }
    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    onSubmit({
      ...formData,
      amount: parseFloat(formData.amount as any),
    } as any);

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6">{title}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="form-label">Amount</label>
            <input
              type="number"
              step="0.01"
              className="input"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            />
            {errors.amount && <span className="error-text">{errors.amount}</span>}
          </div>

          <div>
            <label className="form-label">Type</label>
            <select
              className="input"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as RecordType })}
            >
              <option value={RecordType.INCOME}>Income</option>
              <option value={RecordType.EXPENSE}>Expense</option>
            </select>
          </div>

          <div>
            <label className="form-label">Category</label>
            <input
              type="text"
              className="input"
              placeholder="e.g., Salary, Food, Transport"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            />
            {errors.category && <span className="error-text">{errors.category}</span>}
          </div>

          <div>
            <label className="form-label">Date</label>
            <input
              type="date"
              className="input"
              value={formData.date}
              max={new Date().toISOString().split('T')[0]}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
            {errors.date && <span className="error-text">{errors.date}</span>}
          </div>

          <div>
            <label className="form-label">Notes (Optional)</label>
            <textarea
              className="input"
              rows={3}
              placeholder="Add any notes..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button type="submit" className="btn-primary flex-1">
              Save
            </button>
            <button
              type="button"
              className="btn-secondary flex-1"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecordFormModal;
