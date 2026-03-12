import React, { useContext } from 'react';
import { Bell, Search, Settings, LogOut } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

export default function Header() {
  const { logout } = useContext(AuthContext);

  return (
    <header className="h-20 bg-white/70 backdrop-blur-md border-b border-slate-200/60 px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-3 bg-white/50 border border-slate-200 px-4 py-2.5 rounded-2xl w-96 text-slate-500 focus-within:ring-2 focus-within:ring-primary-100 focus-within:border-primary-300 transition-all shadow-sm">
        <Search className="w-5 h-5 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search pets, users, appointments..." 
          className="bg-transparent border-none focus:outline-none w-full text-sm placeholder-slate-400"
        />
      </div>
      <div className="flex items-center gap-3">
        <button className="p-2.5 relative text-slate-500 hover:bg-slate-100 rounded-full transition-colors hover:text-slate-800">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-full transition-colors hover:text-slate-800">
          <Settings className="w-5 h-5" />
        </button>
        <button 
          onClick={logout}
          className="flex items-center gap-2 p-2 px-4 text-rose-500 hover:bg-rose-50 rounded-xl transition-all font-bold text-sm"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </header>
  );
}
