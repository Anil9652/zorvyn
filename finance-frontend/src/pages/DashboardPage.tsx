import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { useAuthStore } from '../store/authStore';
import apiClient from '../api/axios';
import { FinancialRecord, DashboardSummary, RecordType } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { formatCurrency, formatCurrencyWithSign, formatChartLabel } from '../utils/currency';
import { Role } from '../types';

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899'];

const DashboardPage = () => {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    fetchDashboardSummary();
  }, []);

  const fetchDashboardSummary = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/dashboard/summary');
      setSummary(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch dashboard summary');
    } finally {
      setLoading(false);
    }
  };

  if (loading || !summary) {
    return <LoadingSpinner />;
  }

  // Transform monthly trends for chart
  const monthlyChartData = summary.monthlyTrends.reduce((acc: any, trend) => {
    const monthKey = `${trend.year}-${String(trend.month).padStart(2, '0')}`;
    const existing = acc.find((item: any) => item.month === monthKey);
    
    if (existing) {
      existing[trend.type === RecordType.INCOME ? 'income' : 'expense'] = trend.amount;
    } else {
      acc.push({
        month: monthKey,
        income: trend.type === RecordType.INCOME ? trend.amount : 0,
        expense: trend.type === RecordType.EXPENSE ? trend.amount : 0,
      });
    }
    return acc;
  }, []);

  const categoryChartData = summary.categoryTotals.map(cat => ({
    name: cat.category,
    value: Number(cat.total),
  }));

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 lg:ml-0 mt-16 lg:mt-0 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              Welcome, {user?.name}
            </h1>
            <p className="text-lg text-gray-600 font-semibold">
              {user?.role === Role.ADMIN ? '🛡️ Admin Dashboard' : 
               user?.role === Role.ANALYST ? '📊 Analyst Dashboard' : 
               '👁️ Viewer Dashboard'}
            </p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Total Income */}
            <div className="card border-l-4 border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Total Income</p>
                  <p className="text-3xl font-bold text-green-600">
                    {formatCurrency(summary.totalIncome)}
                  </p>
                </div>
                <div className="text-4xl text-green-200">📈</div>
              </div>
            </div>

            {/* Total Expenses */}
            <div className="card border-l-4 border-red-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Total Expenses</p>
                  <p className="text-3xl font-bold text-red-600">
                    {formatCurrency(summary.totalExpenses)}
                  </p>
                </div>
                <div className="text-4xl text-red-200">📉</div>
              </div>
            </div>

            {/* Net Balance */}
            <div className="card border-l-4 border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Net Balance</p>
                  <p className={`text-3xl font-bold ${Number(summary.netBalance) >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
                    {formatCurrency(summary.netBalance)}
                  </p>
                </div>
                <div className="text-4xl text-blue-200">💰</div>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Monthly Trends Chart */}
            <div className="card">
              <h2 className="text-xl font-bold mb-4">Monthly Trends</h2>
              <div className="overflow-x-auto">
                <BarChart width={400} height={300} data={monthlyChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="income" fill="#10b981" />
                  <Bar dataKey="expense" fill="#ef4444" />
                </BarChart>
              </div>
            </div>

            {/* Category Distribution */}
            <div className="card">
              <h2 className="text-xl font-bold mb-4">📊 Category Distribution</h2>
              <div className="flex flex-col items-center">
                <PieChart width={400} height={300}>
                  <Pie
                    data={categoryChartData}
                    cx={150}
                    cy={120}
                    labelLine={true}
                    label={({ name, value, percent }) => {
                      const percentage = (percent * 100).toFixed(1);
                      return `${percentage}%`;
                    }}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryChartData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => formatCurrency(value)}
                    labelStyle={{ color: '#000' }}
                    contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                  />
                </PieChart>
                
                {/* Category Legend */}
                <div className="w-full mt-6 border-t pt-4">
                  <div className="grid grid-cols-2 gap-3">
                    {categoryChartData.map((category, index) => (
                      <div key={category.name} className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full flex-shrink-0" 
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-700 truncate">{category.name}</p>
                          <p className="text-xs text-gray-500">{formatCurrency(category.value)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b">
                  <tr>
                    <th className="text-left py-3 px-4 font-bold">Date</th>
                    <th className="text-left py-3 px-4 font-bold">Category</th>
                    <th className="text-left py-3 px-4 font-bold">Type</th>
                    <th className="text-right py-3 px-4 font-bold">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {summary.recentActivity.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-8 text-gray-500">
                        No recent activity
                      </td>
                    </tr>
                  ) : (
                    summary.recentActivity.map((record) => (
                      <tr key={record.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">{new Date(record.date).toLocaleDateString()}</td>
                        <td className="py-3 px-4">{record.category}</td>
                        <td className="py-3 px-4">
                          <span className={`badge ${record.type === RecordType.INCOME ? 'badge-income' : 'badge-expense'}`}>
                            {record.type}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right font-bold">
                          {formatCurrencyWithSign(record.amount, record.type)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
