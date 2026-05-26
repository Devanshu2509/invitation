import React from 'react';
import { Bell, UserCircle } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  const { user } = useAuthStore();

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 font-sans">
      <h1 className="text-xl font-semibold text-slate-800">{title}</h1>
      
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
        <div className="h-6 w-px bg-slate-200"></div>
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-sm font-black text-slate-900 leading-tight">{user?.full_name || 'Aamantran Member'}</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{user?.email}</span>
          </div>
          <UserCircle className="w-9 h-9 text-slate-200" />
        </div>
      </div>
    </header>
  );
}
