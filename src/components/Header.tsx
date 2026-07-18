import React, { useState } from 'react';
import { Bell, Check, Info } from 'lucide-react';
import { UserProfile, AppNotification } from '../types';

interface HeaderProps {
  profile: UserProfile;
  notifications: AppNotification[];
  onMarkAllAsRead: () => void;
}

export default function Header({ profile, notifications, onMarkAllAsRead }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter(n => n.isNew).length;

  return (
    <header className="bg-white dark:bg-vibrant-dark-card border-b-2 border-vibrant-dark/10 dark:border-white/10 w-full h-[64px] flex justify-between items-center px-4 sticky top-0 z-50 transition-colors">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 bg-vibrant-orange rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-orange-500/20">
          P
        </div>
        <span className="font-sans text-lg font-black tracking-tight text-vibrant-dark dark:text-white uppercase">
          Penyuluh KB
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-100 border-2 border-vibrant-orange flex items-center justify-center shrink-0">
          <img
            alt="BKKBN Officer Profile"
            className="w-full h-full object-cover"
            src={profile.avatar}
          />
        </div>

        <div className="relative">
          <button
            aria-label="Notifications"
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-9 h-9 flex items-center justify-center text-vibrant-dark dark:text-slate-300 hover:bg-vibrant-gray dark:hover:bg-vibrant-dark/50 transition-colors rounded-xl border border-slate-200 dark:border-slate-750 active:scale-95 relative cursor-pointer"
          >
            <Bell className="w-4 h-4 text-vibrant-orange" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-vibrant-yellow border border-white dark:border-slate-900 rounded-full animate-pulse" />
            )}
          </button>

        {showNotifications && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setShowNotifications(false)}
            />
            {/* Dropdown panel */}
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-vibrant-dark-card rounded-[1.5rem] border-2 border-vibrant-dark/15 dark:border-white/15 shadow-xl py-2.5 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
              <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-850 flex justify-between items-center">
                <span className="font-black text-sm text-vibrant-dark dark:text-white uppercase tracking-wider">Notifikasi</span>
                {unreadCount > 0 && (
                  <button
                    onClick={() => {
                      onMarkAllAsRead();
                    }}
                    className="text-xs text-vibrant-orange hover:text-vibrant-orange/80 dark:text-orange-400 font-bold cursor-pointer transition-colors"
                  >
                    Tandai semua dibaca
                  </button>
                )}
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="px-4 py-6 text-center text-xs text-slate-400">
                    Tidak ada notifikasi
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`px-4 py-3 border-b border-slate-50 dark:border-slate-800/40 last:border-0 flex gap-2.5 hover:bg-vibrant-cream dark:hover:bg-vibrant-dark/30 transition-colors ${
                        notification.isNew ? 'bg-orange-500/5 dark:bg-orange-500/15' : ''
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {notification.title.includes('Disetujui') ? (
                          <div className="w-6 h-6 rounded-lg bg-green-100 dark:bg-green-950 text-green-600 dark:text-green-400 flex items-center justify-center">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-lg bg-orange-100 dark:bg-orange-950 text-vibrant-orange dark:text-orange-400 flex items-center justify-center">
                            <Info className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline gap-1">
                          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                            {notification.title}
                          </h4>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 shrink-0">
                            {notification.time}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-300 mt-0.5 leading-relaxed">
                          {notification.message}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        )}
      </div>
      </div>
    </header>
  );
}
