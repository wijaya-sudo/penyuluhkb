import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  CheckCircle, 
  Clock, 
  MapPin, 
  User, 
  Users, 
  FileEdit, 
  Eye, 
  Plus, 
  AlertCircle,
  Hourglass,
  X
} from 'lucide-react';
import { ScheduleItem, ActivityReport } from '../types';

interface ScheduleViewProps {
  schedule: ScheduleItem[];
  reports: ActivityReport[];
  onNavigateToFormWithActivity: (activity: ScheduleItem) => void;
  onViewReport: (reportId: string) => void;
  onAddScheduleItem: (newItem: Omit<ScheduleItem, 'id'>) => void;
}

export default function ScheduleView({ 
  schedule, 
  reports, 
  onNavigateToFormWithActivity, 
  onViewReport,
  onAddScheduleItem 
}: ScheduleViewProps) {
  // We'll focus on October 2023 to match screenshots
  const [selectedDate, setSelectedDate] = useState('2023-10-10');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states for adding schedule item
  const [newTitle, setNewTitle] = useState('');
  const [newTimeStart, setNewTimeStart] = useState('09:00');
  const [newTimeEnd, setNewTimeEnd] = useState('11:00');
  const [newDate, setNewDate] = useState('2023-10-10');
  const [newLocation, setNewLocation] = useState('');
  const [newTargetName, setNewTargetName] = useState('');
  const [newTargetGroup, setNewTargetGroup] = useState('');
  const [newStatus, setNewStatus] = useState<'Belum' | 'Menunggu'>('Belum');

  const daysOfWeek = [
    { dayName: 'Sen', dayNum: '09', dateStr: '2023-10-09' },
    { dayName: 'Sel', dayNum: '10', dateStr: '2023-10-10' },
    { dayName: 'Rab', dayNum: '11', dateStr: '2023-10-11' },
    { dayName: 'Kam', dayNum: '12', dateStr: '2023-10-12' },
    { dayName: 'Jum', dayNum: '13', dateStr: '2023-10-13' },
  ];

  // Filter schedule items for selected day
  const filteredSchedule = schedule.filter(item => item.date === selectedDate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newLocation) return;

    onAddScheduleItem({
      title: newTitle,
      time: `${newTimeStart} - ${newTimeEnd} WIB`,
      date: newDate,
      location: newLocation,
      targetName: newTargetName || undefined,
      targetGroup: newTargetGroup || undefined,
      status: newStatus,
    });

    // Reset Form
    setNewTitle('');
    setNewLocation('');
    setNewTargetName('');
    setNewTargetGroup('');
    setNewStatus('Belum');
    setShowAddModal(false);

    // Swap to the newly added item's date so the user can see it!
    setSelectedDate(newDate);
  };

  return (
    <div className="flex-grow pb-24 max-w-3xl mx-auto w-full px-4 pt-5">
      {/* Date Filter Section */}
      <section className="mb-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-black uppercase tracking-tight text-vibrant-dark dark:text-white">
            Jadwal Kegiatan
          </h2>
          <button className="flex items-center gap-1.5 text-vibrant-orange font-black text-xs bg-white dark:bg-vibrant-dark-card px-3.5 py-1.5 rounded-xl border-2 border-vibrant-dark dark:border-white/20 hover:shadow transition-all">
            <CalendarIcon className="w-4 h-4" />
            <span>Oktober 2023</span>
          </button>
        </div>

        {/* Date Scroller */}
        <div className="flex gap-2.5 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-hide">
          {daysOfWeek.map((day) => {
            const isActive = selectedDate === day.dateStr;
            return (
              <button
                key={day.dateStr}
                onClick={() => setSelectedDate(day.dateStr)}
                className={`flex flex-col items-center justify-center w-14 py-2.5 rounded-xl border-2 transition-all cursor-pointer ${
                  isActive
                    ? 'border-vibrant-dark bg-vibrant-yellow text-vibrant-dark font-black scale-[1.03] shadow-md'
                    : 'border-vibrant-dark/10 dark:border-white/10 bg-white dark:bg-vibrant-dark-card text-vibrant-dark/60 dark:text-slate-400 hover:bg-vibrant-gray dark:hover:bg-vibrant-dark/60'
                }`}
              >
                <span className="text-[10px] tracking-widest uppercase font-black">{day.dayName}</span>
                <span className="text-base mt-1 font-black">{day.dayNum}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Schedule List */}
      <section className="space-y-4">
        {filteredSchedule.length === 0 ? (
          <div className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-[2rem] p-8 text-center shadow-md">
            <CalendarIcon className="w-10 h-10 text-vibrant-orange mx-auto mb-2.5" />
            <h3 className="text-sm font-black uppercase tracking-wider text-vibrant-dark dark:text-slate-300">Tidak ada jadwal kegiatan</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">Silakan tambahkan kegiatan baru menggunakan tombol (+) di kanan bawah.</p>
          </div>
        ) : (
          filteredSchedule.map((item) => {
            let leftBorderBg = 'bg-slate-300 dark:bg-slate-600';
            let statusBadge = null;

            if (item.status === 'Selesai') {
              leftBorderBg = 'bg-green-600';
              statusBadge = (
                <div className="bg-green-100 text-green-800 border border-green-200 dark:bg-green-950 dark:text-green-300 px-2.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Selesai</span>
                </div>
              );
            } else if (item.status === 'Belum') {
              leftBorderBg = 'bg-vibrant-yellow';
              statusBadge = (
                <div className="bg-vibrant-yellow/30 text-vibrant-dark border border-vibrant-yellow/65 dark:bg-vibrant-yellow/10 dark:text-vibrant-yellow px-2.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Belum</span>
                </div>
              );
            } else if (item.status === 'Menunggu') {
              leftBorderBg = 'bg-vibrant-orange';
              statusBadge = (
                <div className="bg-vibrant-gray dark:bg-vibrant-dark/40 text-vibrant-dark/65 dark:text-slate-400 border border-vibrant-dark/10 dark:border-white/10 px-2.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
                  <Hourglass className="w-3.5 h-3.5" />
                  <span>Menunggu</span>
                </div>
              );
            }

            return (
              <div
                key={item.id}
                className="relative bg-white dark:bg-vibrant-dark-card rounded-[1.8rem] border-2 border-vibrant-dark dark:border-white/20 overflow-hidden shadow-md flex flex-col p-5 pl-6 hover:scale-[1.01] transition-all duration-200"
              >
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${leftBorderBg}`} />
                
                <div className="flex justify-between items-start mb-2.5 gap-2">
                  <h3 className="text-base font-black text-vibrant-dark dark:text-white leading-tight">
                    {item.title}
                  </h3>
                  {statusBadge}
                </div>

                <div className="space-y-1.5 text-xs text-vibrant-dark/80 dark:text-slate-400 font-medium">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-vibrant-orange shrink-0" />
                    <span>{item.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-vibrant-orange shrink-0" />
                    <span>{item.location}</span>
                  </div>
                  {item.targetName && (
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-vibrant-orange shrink-0" />
                      <span>{item.targetName}</span>
                    </div>
                  )}
                  {item.targetGroup && (
                    <div className="flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-vibrant-orange shrink-0" />
                      <span>{item.targetGroup}</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex gap-2">
                  {item.status === 'Selesai' ? (
                    <button
                      onClick={() => {
                        if (item.reportId) {
                          onViewReport(item.reportId);
                        } else {
                          // Try to find a report with matching title or activityId
                          const matchingReport = reports.find(r => r.title === item.title || r.activityId === item.id);
                          if (matchingReport) {
                            onViewReport(matchingReport.id);
                          } else {
                            // If none exists, allow making a report
                            onNavigateToFormWithActivity(item);
                          }
                        }
                      }}
                      className="flex-1 h-10 border-2 border-vibrant-dark dark:border-white/20 text-vibrant-dark dark:text-white font-black rounded-xl hover:bg-vibrant-gray dark:hover:bg-vibrant-dark/50 transition-all flex items-center justify-center gap-1.5 cursor-pointer text-xs uppercase tracking-wider"
                    >
                      <Eye className="w-4 h-4 text-vibrant-orange" />
                      <span>Lihat Laporan</span>
                    </button>
                  ) : item.status === 'Belum' ? (
                    <button
                      onClick={() => onNavigateToFormWithActivity(item)}
                      className="flex-1 h-10 bg-vibrant-orange hover:bg-opacity-95 text-white font-black rounded-xl border-2 border-vibrant-dark dark:border-white/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer text-xs uppercase tracking-wider shadow-md shadow-orange-500/20"
                    >
                      <FileEdit className="w-4 h-4 text-vibrant-yellow" />
                      <span>Buat Laporan</span>
                    </button>
                  ) : (
                    <button
                      disabled
                      className="flex-1 h-10 bg-vibrant-gray dark:bg-vibrant-dark/40 text-vibrant-dark/40 dark:text-slate-600 font-black rounded-xl border-2 border-vibrant-dark/10 dark:border-white/10 flex items-center justify-center gap-1.5 text-xs uppercase tracking-wider cursor-not-allowed opacity-60"
                    >
                      <FileEdit className="w-4 h-4" />
                      <span>Buat Laporan</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* Floating Action Button */}
      <button
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-24 right-4 w-14 h-14 bg-vibrant-orange text-white rounded-2xl border-2 border-vibrant-dark dark:border-white shadow-[0_4px_16px_rgba(255,95,31,0.3)] flex items-center justify-center hover:scale-110 hover:shadow-xl transition-all active:scale-95 z-40 cursor-pointer group"
      >
        <Plus className="w-6 h-6 stroke-[3px] group-hover:rotate-90 transition-transform duration-200" />
      </button>

      {/* Add New Activity Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-vibrant-dark/60 dark:bg-vibrant-dark/80 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-vibrant-dark-card rounded-[2rem] border-2 border-vibrant-dark dark:border-white/30 w-full max-w-md shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-5 py-4 border-b-2 border-vibrant-dark/10 dark:border-white/10 flex justify-between items-center bg-vibrant-gray dark:bg-vibrant-dark/50">
              <span className="font-black text-base text-vibrant-dark dark:text-white uppercase tracking-wider">Tambah Jadwal Kegiatan</span>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-vibrant-dark hover:text-vibrant-orange dark:text-slate-400 dark:hover:text-vibrant-orange p-1 rounded-full hover:bg-vibrant-gray dark:hover:bg-vibrant-dark cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-[10px] font-black text-vibrant-dark/65 dark:text-slate-400 uppercase tracking-widest mb-1">
                  Nama Kegiatan / Acara *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Kunjungan Rumah Ibu Hamil"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-white dark:bg-vibrant-dark border-2 border-vibrant-dark dark:border-white/20 rounded-xl px-3 py-2 text-xs text-vibrant-dark dark:text-white focus:outline-none focus:border-vibrant-orange focus:dark:border-vibrant-orange"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black text-vibrant-dark/65 dark:text-slate-400 uppercase tracking-widest mb-1">
                    Tanggal Kegiatan *
                  </label>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full bg-white dark:bg-vibrant-dark border-2 border-vibrant-dark dark:border-white/20 rounded-xl px-3 py-2 text-xs text-vibrant-dark dark:text-white focus:outline-none focus:border-vibrant-orange focus:dark:border-vibrant-orange"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-vibrant-dark/65 dark:text-slate-400 uppercase tracking-widest mb-1">
                    Status Awal *
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as 'Belum' | 'Menunggu')}
                    className="w-full bg-white dark:bg-vibrant-dark border-2 border-vibrant-dark dark:border-white/20 rounded-xl px-3 py-2 text-xs text-vibrant-dark dark:text-white focus:outline-none focus:border-vibrant-orange focus:dark:border-vibrant-orange"
                  >
                    <option value="Belum">Belum Terlaksana</option>
                    <option value="Menunggu">Menunggu Waktu</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black text-vibrant-dark/65 dark:text-slate-400 uppercase tracking-widest mb-1">
                    Waktu Mulai
                  </label>
                  <input
                    type="time"
                    value={newTimeStart}
                    onChange={(e) => setNewTimeStart(e.target.value)}
                    className="w-full bg-white dark:bg-vibrant-dark border-2 border-vibrant-dark dark:border-white/20 rounded-xl px-3 py-2 text-xs text-vibrant-dark dark:text-white focus:outline-none focus:border-vibrant-orange"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-vibrant-dark/65 dark:text-slate-400 uppercase tracking-widest mb-1">
                    Waktu Selesai
                  </label>
                  <input
                    type="time"
                    value={newTimeEnd}
                    onChange={(e) => setNewTimeEnd(e.target.value)}
                    className="w-full bg-white dark:bg-vibrant-dark border-2 border-vibrant-dark dark:border-white/20 rounded-xl px-3 py-2 text-xs text-vibrant-dark dark:text-white focus:outline-none focus:border-vibrant-orange"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-vibrant-dark/65 dark:text-slate-400 uppercase tracking-widest mb-1">
                  Tempat / Lokasi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Balai Desa Margahayu RT 02"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full bg-white dark:bg-vibrant-dark border-2 border-vibrant-dark dark:border-white/20 rounded-xl px-3 py-2 text-xs text-vibrant-dark dark:text-white focus:outline-none focus:border-vibrant-orange"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 border-t-2 border-vibrant-dark/10 dark:border-white/10 pt-3">
                <div className="col-span-2">
                  <span className="text-[10px] font-black text-vibrant-orange uppercase tracking-widest block mb-2">
                    Target Sasaran (Isi salah satu)
                  </span>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-vibrant-dark/65 dark:text-slate-400 uppercase tracking-widest mb-1">
                    Nama Individu / KK
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Kel. Bp. Rian"
                    value={newTargetName}
                    onChange={(e) => setNewTargetName(e.target.value)}
                    className="w-full bg-white dark:bg-vibrant-dark border-2 border-vibrant-dark dark:border-white/20 rounded-xl px-3 py-2 text-xs text-vibrant-dark dark:text-white focus:outline-none focus:border-vibrant-orange"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-vibrant-dark/65 dark:text-slate-400 uppercase tracking-widest mb-1">
                    Nama Kelompok
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Kelompok BKB Melati"
                    value={newTargetGroup}
                    onChange={(e) => setNewTargetGroup(e.target.value)}
                    className="w-full bg-white dark:bg-vibrant-dark border-2 border-vibrant-dark dark:border-white/20 rounded-xl px-3 py-2 text-xs text-vibrant-dark dark:text-white focus:outline-none focus:border-vibrant-orange"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-3 border-t-2 border-vibrant-dark/10 dark:border-white/10 gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="h-9 px-4 rounded-xl text-slate-500 hover:bg-vibrant-gray text-xs font-black uppercase tracking-wider cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 bg-vibrant-orange text-white border-2 border-vibrant-dark dark:border-white/30 font-black rounded-xl text-xs uppercase tracking-wider shadow-md hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                >
                  Simpan Jadwal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
