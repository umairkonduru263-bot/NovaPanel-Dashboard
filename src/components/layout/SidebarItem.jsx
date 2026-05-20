import React from 'react';
import { NavLink } from 'react-router-dom';

export default function SidebarItem({ item, isActive }) {
  return (
    <NavLink
      to={item.path}
      className={({ isActive: navIsActive }) => `
        flex items-center gap-3 px-3 py-2.5 rounded-figma-md font-medium transition-all duration-200
        ${(isActive || navIsActive)
          ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400' 
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-200'}
      `}
    >
      <item.icon className={`w-5 h-5 ${window.location.pathname === item.path ? 'text-brand-500 dark:text-brand-400' : 'text-slate-400 group-hover:text-slate-500'}`} />
      {item.label}
    </NavLink>
  );
}
