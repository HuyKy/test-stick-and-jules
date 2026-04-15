import React from 'react';
import {
  DollarSign,
  ArrowUpRight,
  Calculator
} from 'lucide-react';
import { cn } from '../lib/utils';

const Salary = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-government-primary">Lương & Phụ cấp</h2>
        </div>
        <button className="bg-government-primary text-white px-4 py-2 rounded-lg text-sm font-medium">
          <Calculator className="w-4 h-4 mr-2 inline" />
          Tính lương
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-green-600" />
          Thông tin lương hiện tại
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase">Hệ số lương</label>
            <p className="text-xl font-bold text-gray-900 mt-1">4.40</p>
          </div>
          <div className="bg-government-light p-4 rounded-xl">
            <label className="text-xs font-semibold text-gray-500 uppercase">Tổng thu nhập dự kiến</label>
            <p className="text-3xl font-black text-government-primary mt-2">13,264,000 đ</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Salary;
