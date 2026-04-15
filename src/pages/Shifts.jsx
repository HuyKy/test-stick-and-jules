import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus
} from 'lucide-react';
import { cn } from '../lib/utils';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, addMonths, subMonths } from 'date-fns';
import { vi } from 'date-fns/locale';

const Shifts = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const mockShifts = [
    { name: 'BS. Nguyễn Văn A', shifts: { '2026-04-15': 'Trực Lãnh đạo' } },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-government-primary">Lịch trực & Chấm công</h2>
        </div>
        <button className="bg-government-primary text-white px-4 py-2 rounded-lg text-sm font-medium">
          Phê duyệt lịch tháng
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900 capitalize">
            {format(currentMonth, 'MMMM yyyy', { locale: vi })}
          </h3>
          <div className="flex gap-1">
            <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-1 border border-gray-200 rounded hover:bg-gray-50"><ChevronLeft className="w-4 h-4" /></button>
            <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-1 border border-gray-200 rounded hover:bg-gray-50"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 w-48 border-r">Họ và tên</th>
                {days.slice(0, 10).map(day => (
                  <th key={day.toString()} className="px-2 py-3 text-center text-xs font-semibold border-r text-gray-500">
                    {format(day, 'd')}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockShifts.map((person, idx) => (
                <tr key={idx} className="border-b border-gray-100">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900 border-r">{person.name}</td>
                  {days.slice(0, 10).map(day => (
                    <td key={day.toString()} className="px-1 py-3 text-center border-r">
                      {person.shifts[format(day, 'yyyy-MM-dd')] && (
                        <div className="text-[10px] bg-red-500 text-white p-1 rounded">TLĐ</div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Shifts;
