import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import Header from './components/Header';
import BottomNavBar from './components/BottomNavBar';
import HomeView from './components/HomeView';
import ScheduleView from './components/ScheduleView';
import ReportsView from './components/ReportsView';
import ProfileView from './components/ProfileView';

import { ActivityReport, ScheduleItem, UserProfile, AppNotification } from './types';
import { 
  initialUserProfile, 
  initialReports, 
  initialSchedule, 
  initialNotifications 
} from './data/initialData';

export default function App() {
  // Navigation active tab
  const [activeTab, setActiveTab] = useState<'Home' | 'Schedule' | 'Reports' | 'Profile'>('Home');
  
  // Reports sub-tab ('List' or 'Form')
  const [reportsSubTab, setReportsSubTab] = useState<'List' | 'Form'>('List');

  // Currently selected schedule item for creating a report
  const [editingActivity, setEditingActivity] = useState<ScheduleItem | null>(null);

  // Core persistent states
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('plkb_profile');
    return saved ? JSON.parse(saved) : initialUserProfile;
  });

  const [reports, setReports] = useState<ActivityReport[]>(() => {
    const saved = localStorage.getItem('plkb_reports');
    return saved ? JSON.parse(saved) : initialReports;
  });

  const [schedule, setSchedule] = useState<ScheduleItem[]>(() => {
    const saved = localStorage.getItem('plkb_schedule');
    return saved ? JSON.parse(saved) : initialSchedule;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('plkb_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  // Success Toast state
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('plkb_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('plkb_reports', JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem('plkb_schedule', JSON.stringify(schedule));
  }, [schedule]);

  useEffect(() => {
    localStorage.setItem('plkb_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Handle Mark All Notifications as Read
  const handleMarkAllNotificationsAsRead = () => {
    const updated = notifications.map(n => ({ ...n, isNew: false }));
    setNotifications(updated);
  };

  // Helper to show custom dynamic success toast
  const triggerToast = (message: string) => {
    setSuccessToast(message);
    setTimeout(() => {
      setSuccessToast(null);
    }, 3500);
  };

  // Handle saving/submitting a report
  const handleSaveReport = (newReport: ActivityReport) => {
    // Check if report already exists (editing) or is new
    const exists = reports.some(r => r.id === newReport.id);
    let updatedReports;

    if (exists) {
      updatedReports = reports.map(r => r.id === newReport.id ? newReport : r);
      triggerToast('Laporan berhasil diperbarui!');
    } else {
      updatedReports = [newReport, ...reports];
      triggerToast('Laporan baru berhasil disimpan!');
    }

    setReports(updatedReports);

    // If report is linked to an activity, update the activity as 'Selesai' and link it
    if (newReport.activityId) {
      const updatedSchedule = schedule.map(item => {
        if (item.id === newReport.activityId) {
          return {
            ...item,
            status: 'Selesai' as const,
            reportId: newReport.id
          };
        }
        return item;
      });
      setSchedule(updatedSchedule);

      // Create a nice dynamic notification about the successful report completion
      const newNotif: AppNotification = {
        id: `not-${Date.now()}`,
        title: 'Laporan Selesai Diunggah',
        message: `Laporan untuk kegiatan "${newReport.title}" telah terkirim dan disimpan.`,
        time: 'Baru saja',
        isNew: true
      };
      setNotifications([newNotif, ...notifications]);
    }
  };

  // Delete a report
  const handleDeleteReport = (id: string) => {
    const reportToDelete = reports.find(r => r.id === id);
    setReports(reports.filter(r => r.id !== id));

    // If report was linked to a schedule activity, unlink it and reset status to 'Belum'
    if (reportToDelete && reportToDelete.activityId) {
      setSchedule(schedule.map(item => {
        if (item.id === reportToDelete.activityId) {
          return {
            ...item,
            status: 'Belum' as const,
            reportId: undefined
          };
        }
        return item;
      }));
    }
    triggerToast('Laporan berhasil dihapus.');
  };

  // Handle adding a new scheduled activity
  const handleAddScheduleItem = (newItem: Omit<ScheduleItem, 'id'>) => {
    const item: ScheduleItem = {
      ...newItem,
      id: `sch-${Date.now()}`
    };
    setSchedule([item, ...schedule]);
    triggerToast('Jadwal kegiatan baru berhasil ditambahkan!');

    // Add a nice app notification
    const newNotif: AppNotification = {
      id: `not-${Date.now()}`,
      title: 'Jadwal Kegiatan Baru',
      message: `Kegiatan "${newItem.title}" telah ditambahkan ke jadwal Anda.`,
      time: 'Baru saja',
      isNew: true
    };
    setNotifications([newNotif, ...notifications]);
  };

  // Navigates directly to the Report form to complete a scheduled activity
  const handleNavigateToFormWithActivity = (activity: ScheduleItem) => {
    setEditingActivity(activity);
    setActiveTab('Reports');
    setReportsSubTab('Form');
  };

  // Navigates directly to the Report form with optional initial parameters
  const handleNavigateToFormWithParams = (initialTitle?: string, initialDate?: string) => {
    setEditingActivity(null); // Fresh manual report
    setActiveTab('Reports');
    setReportsSubTab('Form');
  };

  // Handle viewing an existing report from the schedule card
  const handleViewReport = (reportId: string) => {
    // Switch to Reports list view, we can pre-set the search term to view it or just open Reports
    setActiveTab('Reports');
    setReportsSubTab('List');
  };

  return (
    <div className="bg-vibrant-cream dark:bg-vibrant-dark text-[#1D1D1F] dark:text-slate-100 min-h-screen flex flex-col font-sans transition-colors duration-150">
      
      {/* Top Header Section */}
      <Header 
        profile={profile} 
        notifications={notifications} 
        onMarkAllAsRead={handleMarkAllNotificationsAsRead} 
      />

      {/* Main Container Canvas */}
      <main className="flex-grow flex flex-col">
        {activeTab === 'Home' && (
          <HomeView 
            profile={profile}
            schedule={schedule}
            reports={reports}
            onNavigateToTab={setActiveTab}
            onNavigateToForm={handleNavigateToFormWithParams}
          />
        )}

        {activeTab === 'Schedule' && (
          <ScheduleView 
            schedule={schedule}
            reports={reports}
            onNavigateToFormWithActivity={handleNavigateToFormWithActivity}
            onViewReport={handleViewReport}
            onAddScheduleItem={handleAddScheduleItem}
          />
        )}

        {activeTab === 'Reports' && (
          <ReportsView 
            reports={reports}
            onSubmitReport={handleSaveReport}
            onDeleteReport={handleDeleteReport}
            activeSubTab={reportsSubTab}
            onSubTabChange={setReportsSubTab}
            editingActivity={editingActivity}
            onCancelEditingActivity={() => setEditingActivity(null)}
          />
        )}

        {activeTab === 'Profile' && (
          <ProfileView 
            profile={profile}
            reports={reports}
            schedule={schedule}
            onUpdateProfile={setProfile}
          />
        )}
      </main>

      {/* Bottom Nav Bar */}
      <BottomNavBar 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />

      {/* Global Toast Notification */}
      {successToast && (
        <div className="fixed bottom-22 left-1/2 transform -translate-x-1/2 z-50 bg-vibrant-orange text-white text-xs font-black py-3 px-5 rounded-[1.5rem] border-2 border-vibrant-dark dark:border-white shadow-xl flex items-center gap-2.5 animate-in slide-in-from-bottom-5 fade-in duration-200">
          <Check className="w-4 h-4 text-vibrant-yellow shrink-0 stroke-[3px]" />
          <span className="uppercase tracking-wider">{successToast}</span>
        </div>
      )}
    </div>
  );
}
