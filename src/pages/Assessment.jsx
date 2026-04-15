import React, { useState } from 'react';
import {
  Star,
  CheckCircle2,
  User
} from 'lucide-react';
import { cn } from '../lib/utils';

const Assessment = () => {
  const [activeTab, setActiveTab] = useState('self');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-government-primary">Đánh giá & Thi đua</h2>
        </div>
        <div className="flex bg-white border border-gray-200 rounded-lg p-1">
          <button onClick={() => setActiveTab('self')} className={cn("px-4 py-1.5 text-sm font-medium rounded-md", activeTab === 'self' ? "bg-government-primary text-white" : "text-gray-500")}>Tự đánh giá</button>
          <button onClick={() => setActiveTab('reviews')} className={cn("px-4 py-1.5 text-sm font-medium rounded-md", activeTab === 'reviews' ? "bg-government-primary text-white" : "text-gray-500")}>Duyệt đánh giá</button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Bản tự đánh giá năm 2026</h3>
        <div className="space-y-6">
          <div className="space-y-2">
            <h4 className="font-bold text-gray-900">1. Chính trị tư tưởng, Đạo đức lối sống</h4>
            <textarea className="w-full p-4 border border-gray-200 rounded-xl h-32 outline-none focus:ring-2 focus:ring-government-primary/20"></textarea>
          </div>
          <button className="px-6 py-2 bg-government-primary text-white rounded-lg font-bold">Gửi đánh giá</button>
        </div>
      </div>
    </div>
  );
};

export default Assessment;
