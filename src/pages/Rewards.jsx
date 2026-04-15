import React from 'react';
import {
  Award,
  ShieldAlert,
  FileText
} from 'lucide-react';
import { cn } from '../lib/utils';

const Rewards = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-government-primary">Khen thưởng & Kỷ luật</h2>
        </div>
        <div className="flex gap-3">
          <button className="bg-red-50 text-red-600 border border-red-100 px-4 py-2 rounded-lg text-sm font-medium">Lập biên bản kỷ luật</button>
          <button className="bg-government-primary text-white px-4 py-2 rounded-lg text-sm font-medium">Khen thưởng mới</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-green-50/30 font-bold text-green-800 flex items-center gap-2">
            <Award className="w-5 h-5" /> Khen thưởng
          </div>
          <div className="p-4">
            <p className="text-sm font-bold">Tập thể lao động xuất sắc</p>
            <p className="text-xs text-gray-500">Khoa Hồi sức tích cực - 2026</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-red-50/30 font-bold text-red-800 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5" /> Kỷ luật
          </div>
          <div className="p-4">
            <p className="text-sm font-bold">Khiển trách</p>
            <p className="text-xs text-gray-500">Lê Văn C - Vi phạm quy chế trực</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rewards;
