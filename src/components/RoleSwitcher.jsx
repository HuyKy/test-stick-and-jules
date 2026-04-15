import React from 'react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';
import { User, Shield, Briefcase, Building2, UserCircle } from 'lucide-react';

const RoleSwitcher = () => {
  const { user, login } = useAuth();

  const roles = [
    { id: 'ADMIN', name: 'Quản trị hệ thống', icon: Shield, dept: 'Phòng Công nghệ thông tin' },
    { id: 'HR', name: 'Phòng Tổ chức cán bộ', icon: Briefcase, dept: 'Phòng TCCB' },
    { id: 'LINE_MGT', name: 'Phòng Chỉ đạo tuyến', icon: Building2, dept: 'Phòng CĐT' },
    { id: 'DEPT_HEAD', name: 'Trưởng khoa', icon: UserCircle, dept: 'Khoa Nội' },
    { id: 'STAFF', name: 'Nhân viên y tế', icon: User, dept: 'Khoa Ngoại' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="group relative">
        <button className="bg-government-primary text-white p-4 rounded-full shadow-2xl flex items-center gap-2">
          <Shield className="w-6 h-6" />
          <span className="text-sm font-bold">Giả lập quyền: {user?.role}</span>
        </button>

        <div className="absolute bottom-full right-0 mb-4 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 w-72 hidden group-hover:block">
          <h4 className="text-xs font-black text-gray-400 uppercase mb-4">Chọn vai trò</h4>
          <div className="space-y-2">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => login({ id: Math.random(), name: role.name, role: role.id, department: role.dept })}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left border",
                  user?.role === role.id ? "bg-government-light border-government-primary/30" : "bg-white border-transparent"
                )}
              >
                <role.icon className="w-4 h-4" />
                <span className="text-sm font-bold">{role.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSwitcher;
