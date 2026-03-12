import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Stethoscope, Home, Package, BarChart2 } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Veterinary', path: '/veterinary', icon: Stethoscope },
  { name: 'Shelter', path: '/shelter', icon: Home },
  { name: 'Inventory', path: '/inventory', icon: Package },
  { name: 'Analytics', path: '/analytics', icon: BarChart2 },
];

export default function Sidebar() {
  return (
    <div className="w-64 bg-white border-r border-slate-200 flex flex-col h-full z-20 shadow-sm relative">
      <div className="p-6 border-b border-slate-100 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold shadow-lg shadow-primary-500/30">
          P
        </div>
        <span className="text-xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">PetCare Admin</span>
      </div>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-primary-50 text-primary-600 font-semibold shadow-sm border border-primary-100/50' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110 text-primary-500' : 'group-hover:scale-110'}`} />
                {item.name}
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/60 flex items-center gap-3 hover:bg-slate-100 cursor-pointer transition-colors">
            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold border border-primary-200 shadow-sm">
                AD
            </div>
            <div>
                <p className="text-sm font-semibold text-slate-800 leading-tight">Admin User</p>
                <p className="text-xs text-slate-500">View Profile</p>
            </div>
        </div>
      </div>
    </div>
  );
}
