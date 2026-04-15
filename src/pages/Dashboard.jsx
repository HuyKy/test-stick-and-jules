import React from 'react';
import {
  Users,
  BookOpen,
  Calendar,
  ShieldCheck,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

const Dashboard = () => {
  const stats = [
    { label: 'Tổng số nhân sự', value: '1,524', icon: Users, color: 'bg-blue-500' },
    { label: 'Sắp hết hạn CCHN', value: '42', icon: ShieldCheck, color: 'bg-amber-500' },
    { label: 'Giờ CME trung bình', value: '38.5h', icon: BookOpen, color: 'bg-emerald-500' },
    { label: 'Đang trực', value: '128', icon: Calendar, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-government-primary">Hệ thống Quản lý Công chức, Viên chức</h2>
          <p className="text-gray-500">Chào mừng bạn trở lại, đây là tổng quan tình hình nhân sự hôm nay.</p>
        </div>
        <div className="text-sm font-medium text-gray-400">
          Cập nhật lần cuối: 15/04/2026 09:30
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-start">
              <div className={stat.color + " p-3 rounded-lg text-white"}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="flex items-center text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                <TrendingUp className="w-3 h-3 mr-1" />
                +2.5%
              </span>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-government-primary mb-4">Biến động nhân sự (6 tháng)</h3>
          <div className="h-64 flex items-end justify-between gap-2 pt-4">
            {[65, 78, 82, 75, 90, 85].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-government-primary/20 hover:bg-government-primary rounded-t-lg transition-all duration-300"
                  style={{ height: `${h}%` }}
                ></div>
                <span className="text-xs text-gray-500">T{i+1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-government-primary mb-4">Cảnh báo quan trọng</h3>
          <div className="space-y-4">
            {[
              { msg: '12 bác sĩ sắp hết hạn chứng chỉ hành nghề', type: 'warning' },
              { msg: '5 khoa chưa chốt lịch trực tháng 5', type: 'error' },
              { msg: '8 hồ sơ nhân sự mới cần phê duyệt', type: 'info' },
              { msg: 'Kế hoạch đào tạo CME quý 2 chưa ban hành', type: 'warning' },
            ].map((alert, i) => (
              <div key={i} className={cn(
                "flex gap-3 p-3 rounded-lg border",
                alert.type === 'warning' ? "bg-amber-50 border-amber-100 text-amber-800" :
                alert.type === 'error' ? "bg-red-50 border-red-100 text-red-800" :
                "bg-blue-50 border-blue-100 text-blue-800"
              )}>
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p className="text-sm font-medium leading-tight">{alert.msg}</p>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm font-medium text-government-primary hover:underline">
            Xem tất cả thông báo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
