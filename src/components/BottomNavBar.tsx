import React from 'react';
import { Home, Calendar, FileText, User } from 'lucide-react';

interface BottomNavBarProps {
  activeTab: 'Home' | 'Schedule' | 'Reports' | 'Profile';
  onTabChange: (tab: 'Home' | 'Schedule' | 'Reports' | 'Profile') => void;
}

export default function BottomNavBar({ activeTab, onTabChange }: BottomNavBarProps) {
  const tabs = [
    { id: 'Home' as const, label: 'Home', icon: Home },
    { id: 'Schedule' as const, label: 'Schedule', icon: Calendar },
    { id: 'Reports' as const, label: 'Reports', icon: FileText },
    { id: 'Profile' as const, label: 'Profile', icon: User },
  ];

  return (
    <nav className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark/10 dark:border-white/10 shadow-2xl fixed bottom-4 left-4 right-4 z-50 flex justify-around items-center h-18 rounded-[2rem] max-w-md mx-auto px-2 transition-all">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center transition-all duration-200 relative cursor-pointer ${
              isActive
                ? 'bg-vibrant-orange text-white rounded-2xl px-5 py-2 shadow-lg shadow-orange-500/35 scale-105 font-black'
                : 'text-vibrant-dark/70 dark:text-slate-400 hover:text-vibrant-orange dark:hover:text-orange-400 px-4 py-2 font-bold'
            }`}
          >
            <Icon className={`w-4 h-4 ${isActive ? 'stroke-[3px]' : 'stroke-[2px]'}`} />
            <span className="font-sans text-[10px] uppercase tracking-wider mt-0.5">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
