import React from 'react';
import { Bell, Search, HelpCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const { user } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-gray-200 fixed top-0 right-0 left-64 z-10 px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm cán bộ, hồ sơ..."
            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-government-primary/20 w-80"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
          <HelpCircle className="w-5 h-5" />
        </button>
        <div className="h-8 w-px bg-gray-200 mx-1"></div>
        <div className="text-right">
          <p className="text-xs font-semibold text-gray-900 leading-none">{user?.role}</p>
          <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-tight">{user?.department}</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
