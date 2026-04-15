import React, { useState } from 'react';
import {
  Search,
  Plus,
  Download,
  Edit,
  Trash2,
  FileText,
  UserPlus,
  Filter
} from 'lucide-react';
import { cn } from '../lib/utils';

const mockPersonnel = [
  { id: 'NV001', name: 'Nguyễn Văn A', position: 'Bác sĩ chuyên khoa II', dept: 'Khoa Nội tổng hợp', status: 'Đang làm việc', gender: 'Nam', dob: '15/05/1980', cchn: '001234/BYT-CCHN', party: true },
  { id: 'NV002', name: 'Trần Thị B', position: 'Điều dưỡng trưởng', dept: 'Khoa Ngoại chấn thương', status: 'Đang làm việc', gender: 'Nữ', dob: '22/08/1988', cchn: '005678/BYT-CCHN', party: false },
  { id: 'NV003', name: 'Lê Văn C', position: 'Trưởng khoa', dept: 'Khoa Khám bệnh', status: 'Nghỉ phép', gender: 'Nam', dob: '10/01/1975', cchn: '002345/BYT-CCHN', party: true },
  { id: 'NV004', name: 'Phạm Thị D', position: 'Dược sĩ đại học', dept: 'Khoa Dược', status: 'Đang làm việc', gender: 'Nữ', dob: '05/12/1992', cchn: '009876/BYT-CCHN', party: false },
  { id: 'NV005', name: 'Hoàng Văn E', position: 'Bác sĩ nội trú', dept: 'Khoa Hồi sức tích cực', status: 'Đang làm việc', gender: 'Nam', dob: '30/03/1995', cchn: 'Đang cấp', party: false },
  { id: 'NV006', name: 'Vũ Thị F', position: 'Kỹ thuật viên', dept: 'Khoa Chẩn đoán hình ảnh', status: 'Đang làm việc', gender: 'Nữ', dob: '12/07/1985', cchn: '004321/BYT-CCHN', party: true },
];

const Personnel = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-government-primary">Quản lý Nhân sự</h2>
          <p className="text-gray-500">Quản lý danh sách, hồ sơ công chức, viên chức toàn bệnh viện.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
            <Download className="w-4 h-4" />
            Xuất báo cáo
          </button>
          <button className="flex items-center gap-2 bg-government-primary text-white px-4 py-2 rounded-lg hover:bg-government-dark transition-colors text-sm font-medium">
            <UserPlus className="w-4 h-4" />
            Thêm nhân sự mới
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50/50 flex flex-wrap gap-4 items-center justify-between">
          <div className="relative flex-1 min-w-[300px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm theo tên, mã nhân viên, số CCHN..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-government-primary/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <select className="bg-white border border-gray-200 rounded-lg text-sm px-3 py-2 outline-none">
              <option value="">Tất cả Khoa/Phòng</option>
              <option>Khoa Nội</option>
              <option>Khoa Ngoại</option>
              <option>Phòng Tổ chức</option>
            </select>
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-white text-gray-600">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">Mã NV</th>
                <th className="px-6 py-4 font-semibold">Họ và tên</th>
                <th className="px-6 py-4 font-semibold">Khoa/Phòng</th>
                <th className="px-6 py-4 font-semibold text-center">Đảng viên</th>
                <th className="px-6 py-4 font-semibold">Số CCHN</th>
                <th className="px-6 py-4 font-semibold">Trạng thái</th>
                <th className="px-6 py-4 font-semibold text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockPersonnel.map((person) => (
                <tr key={person.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{person.id}</td>
                  <td className="px-6 py-4 text-sm">
                    <div className="font-semibold text-gray-900">{person.name}</div>
                    <div className="text-gray-500 text-xs">{person.gender} • {person.dob}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{person.dept}</td>
                  <td className="px-6 py-4 text-sm text-center">
                    {person.party ? (
                      <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded">Đ</span>
                    ) : (
                      <span className="text-gray-300">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    <span className="font-mono text-[11px]">{person.cchn}</span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium",
                      person.status === 'Đang làm việc' ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                    )}>
                      {person.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-1 text-gray-400 hover:text-government-primary">
                        <FileText className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-blue-600">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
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

export default Personnel;
