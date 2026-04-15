import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  Upload,
  Search
} from 'lucide-react';
import { cn } from '../lib/utils';

const Training = () => {
  const trainingSummary = [
    { label: 'Hoàn thành đủ giờ', count: 1240, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Thiếu giờ (<48h)', count: 185, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Chưa có dữ liệu', count: 99, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  const recentRequests = [
    { id: 1, name: 'Lê Thị Thu', course: 'Kỹ thuật hồi sức cấp cứu nâng cao', hours: 24, date: '12/04/2026', status: 'Chờ duyệt', provider: 'BV Bạch Mai' },
    { id: 2, name: 'Trần Minh Tâm', course: 'Quản lý chất lượng bệnh viện', hours: 12, date: '10/04/2026', status: 'Đã duyệt', provider: 'Sở Y tế' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-government-primary">Đào tạo liên tục (CME)</h2>
          <p className="text-gray-500">Theo dõi quá trình đào tạo và cập nhật chứng chỉ chuyên môn.</p>
        </div>
        <button className="flex items-center gap-2 bg-government-primary text-white px-4 py-2 rounded-lg hover:bg-government-dark transition-colors text-sm font-medium">
          <Upload className="w-4 h-4" />
          Tải lên chứng chỉ
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {trainingSummary.map((item) => (
          <div key={item.label} className={cn("p-6 rounded-xl border", item.bg, "border-gray-100 shadow-sm")}>
            <p className="text-sm font-medium text-gray-500">{item.label}</p>
            <h3 className={cn("text-3xl font-bold mt-1", item.color)}>{item.count}</h3>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="font-bold text-gray-900">Yêu cầu xác nhận chứng chỉ mới</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">Nhân sự</th>
                <th className="px-6 py-4 font-semibold">Tên khóa học</th>
                <th className="px-6 py-4 font-semibold text-center">Số tiết</th>
                <th className="px-6 py-4 font-semibold text-center">Trạng thái</th>
                <th className="px-6 py-4 font-semibold text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {recentRequests.map((req) => (
                <tr key={req.id}>
                  <td className="px-6 py-4 font-medium text-gray-900">{req.name}</td>
                  <td className="px-6 py-4">{req.course}</td>
                  <td className="px-6 py-4 text-center">{req.hours}h</td>
                  <td className="px-6 py-4 text-center">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      req.status === 'Đã duyệt' ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                    )}>
                      {req.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-government-primary hover:bg-government-light p-1 rounded transition-colors">
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Training;
