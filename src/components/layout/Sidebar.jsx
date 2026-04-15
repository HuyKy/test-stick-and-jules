import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Users,
  BookOpen,
  Calendar,
  CreditCard,
  Award,
  LayoutDashboard,
  ClipboardCheck,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();

  const menuItems = [
    { name: 'Tổng quan', path: '/', icon: LayoutDashboard, roles: ['ADMIN', 'HR', 'LINE_MGT', 'DEPT_HEAD'] },
    { name: 'Quản lý Nhân sự', path: '/personnel', icon: Users, roles: ['ADMIN', 'HR', 'DEPT_HEAD'] },
    { name: 'Đào tạo (CME)', path: '/training', icon: BookOpen, roles: ['ADMIN', 'HR', 'LINE_MGT', 'DEPT_HEAD', 'STAFF'] },
    { name: 'Lịch trực & Chấm công', path: '/shifts', icon: Calendar, roles: ['ADMIN', 'HR', 'DEPT_HEAD', 'STAFF'] },
    { name: 'Lương & Phụ cấp', path: '/salary', icon: CreditCard, roles: ['ADMIN', 'HR', 'STAFF'] },
    { name: 'Đánh giá & Thi đua', path: '/assessment', icon: ClipboardCheck, roles: ['ADMIN', 'HR', 'DEPT_HEAD', 'STAFF'] },
    { name: 'Khen thưởng & Kỷ luật', path: '/rewards', icon: Award, roles: ['ADMIN', 'HR'] },
  ];

  const filteredMenu = menuItems.filter(item => item.roles.includes(user?.role));

  return (
    <div className="w-64 bg-government-primary text-white h-screen flex flex-col fixed left-0 top-0 z-20 transition-all duration-300">
      <div className="p-6 flex items-center gap-3 border-b border-government-secondary/50">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
          <span className="text-government-primary font-bold">H</span>
        </div>
        <div>
          <h1 className="text-lg font-bold leading-none">VN-HRM</h1>
          <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">Hospital Management</p>
        </div>
      </div>

      <nav className="flex-1 mt-4 px-3 space-y-1">
        {filteredMenu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-3 rounded-lg transition-colors group relative",
              isActive
                ? "bg-government-secondary text-white shadow-lg"
                : "text-gray-400 hover:bg-government-secondary/30 hover:text-white"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium text-sm">{item.name}</span>
            {({ isActive }) => isActive && (
              <div className="absolute right-2">
                <ChevronRight className="w-4 h-4" />
              </div>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-government-secondary/50">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 bg-government-accent rounded-full flex items-center justify-center text-government-dark font-bold text-xs">
            {user?.name.charAt(0)}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-[10px] text-gray-400 truncate">{user?.department}</p>
          </div>
          <button className="text-gray-400 hover:text-white">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
