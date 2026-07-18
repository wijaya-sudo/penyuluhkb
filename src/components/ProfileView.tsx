import React, { useState, useEffect } from 'react';
import { 
  User, 
  MapPin, 
  Shield, 
  Phone, 
  Mail, 
  Moon, 
  Sun, 
  Languages, 
  LogOut, 
  Award, 
  Users, 
  FileText, 
  Compass, 
  Settings 
} from 'lucide-react';
import { UserProfile, ActivityReport, ScheduleItem } from '../types';

interface ProfileViewProps {
  profile: UserProfile;
  reports: ActivityReport[];
  schedule: ScheduleItem[];
  onUpdateProfile: (updated: UserProfile) => void;
}

export default function ProfileView({ profile, reports, schedule, onUpdateProfile }: ProfileViewProps) {
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark') || 
             localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  // Toggle Dark Mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Language state
  const [language, setLanguage] = useState<'id' | 'en'>('id');

  // Edit states for user details
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(profile.name);
  const [editNip, setEditNip] = useState(profile.nip);
  const [editWilayah, setEditWilayah] = useState(profile.wilayahTugas);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name: editName,
      nip: editNip,
      wilayahTugas: editWilayah
    });
    setIsEditing(false);
  };

  const totalSelesai = reports.filter(r => r.status === 'Selesai').length + 21;
  const scheduleCount = schedule.length;

  return (
    <div className="flex-grow pb-24 max-w-3xl mx-auto w-full px-4 pt-4 animate-in fade-in duration-200">
      {/* Profile Header Card */}
      <div className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-[2rem] p-6 shadow-md flex flex-col items-center text-center relative overflow-hidden transition-all">
        <div className="absolute right-4 top-4">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-xl bg-vibrant-gray dark:bg-vibrant-dark hover:bg-vibrant-yellow hover:text-vibrant-dark text-vibrant-dark dark:text-white border-2 border-vibrant-dark dark:border-white/20 transition-all cursor-pointer"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-vibrant-yellow" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>

        {/* Profile Avatar */}
        <div className="relative mb-4">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-vibrant-orange bg-vibrant-gray flex items-center justify-center shadow-md shrink-0">
            <img
              src={profile.avatar}
              alt="BKKBN Officer Profile Big"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-1 bg-vibrant-dark dark:bg-vibrant-orange text-white p-1.5 rounded-full border-2 border-white dark:border-vibrant-dark shadow-sm">
            <Award className="w-4 h-4 text-white" />
          </div>
        </div>

        {isEditing ? (
          <form onSubmit={handleSaveProfile} className="w-full max-w-sm space-y-4">
            <div>
              <label className="block text-left text-[10px] font-black text-vibrant-dark/65 dark:text-slate-400 uppercase tracking-widest mb-1">Nama Lengkap</label>
              <input
                type="text"
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full bg-vibrant-gray dark:bg-vibrant-dark border-2 border-vibrant-dark dark:border-white/20 rounded-xl px-3 py-2 text-xs text-center text-vibrant-dark dark:text-white font-black focus:outline-none focus:border-vibrant-orange"
              />
            </div>
            <div>
              <label className="block text-left text-[10px] font-black text-vibrant-dark/65 dark:text-slate-400 uppercase tracking-widest mb-1">NIP Petugas</label>
              <input
                type="text"
                required
                value={editNip}
                onChange={(e) => setEditNip(e.target.value)}
                className="w-full bg-vibrant-gray dark:bg-vibrant-dark border-2 border-vibrant-dark dark:border-white/20 rounded-xl px-3 py-2 text-xs text-center text-vibrant-dark dark:text-white font-bold focus:outline-none focus:border-vibrant-orange"
              />
            </div>
            <div>
              <label className="block text-left text-[10px] font-black text-vibrant-dark/65 dark:text-slate-400 uppercase tracking-widest mb-1">Wilayah Tugas</label>
              <input
                type="text"
                required
                value={editWilayah}
                onChange={(e) => setEditWilayah(e.target.value)}
                className="w-full bg-vibrant-gray dark:bg-vibrant-dark border-2 border-vibrant-dark dark:border-white/20 rounded-xl px-3 py-2 text-xs text-center text-vibrant-dark dark:text-white font-bold focus:outline-none focus:border-vibrant-orange"
              />
            </div>
            <div className="flex gap-2.5 pt-2 justify-center">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 border-2 border-vibrant-dark dark:border-white/20 rounded-xl text-xs font-black uppercase tracking-wider text-vibrant-dark dark:text-white hover:bg-vibrant-gray transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-vibrant-orange border-2 border-vibrant-dark text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-sm cursor-pointer"
              >
                Simpan
              </button>
            </div>
          </form>
        ) : (
          <>
            <h3 className="text-lg font-black text-vibrant-dark dark:text-white leading-tight uppercase tracking-wider">
              {profile.name}
            </h3>
            <p className="text-xs font-black uppercase tracking-widest text-vibrant-orange mt-1 flex items-center justify-center gap-1">
              <Shield className="w-3.5 h-3.5 text-vibrant-orange" />
              <span>{profile.role}</span>
            </p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono mt-0.5">
              {profile.nip}
            </p>

            <div className="flex items-center gap-1.5 text-xs text-vibrant-dark dark:text-slate-300 bg-vibrant-gray dark:bg-vibrant-dark px-4 py-2 rounded-xl mt-3.5 border-2 border-vibrant-dark/10 dark:border-white/10 font-black uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-vibrant-orange shrink-0" />
              <span>Wilayah Kerja: {profile.wilayahTugas}</span>
            </div>

            <button
              onClick={() => {
                setEditName(profile.name);
                setEditNip(profile.nip);
                setEditWilayah(profile.wilayahTugas);
                setIsEditing(true);
              }}
              className="mt-4 text-xs font-black uppercase tracking-wider text-vibrant-dark dark:text-white border-2 border-vibrant-dark dark:border-white/20 bg-white dark:bg-vibrant-dark hover:bg-vibrant-gray px-4 py-2 rounded-xl transition-colors cursor-pointer"
            >
              Ubah Profil
            </button>
          </>
        )}
      </div>

      {/* Performance Analytics Grid */}
      <div className="grid grid-cols-3 gap-3.5 mt-5">
        <div className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 p-4 rounded-2xl flex flex-col items-center justify-center text-center shadow-md transition-all hover:scale-102">
          <FileText className="w-5 h-5 text-vibrant-orange mb-1" />
          <span className="text-2xl font-black italic text-vibrant-dark dark:text-white leading-none mt-1">
            {totalSelesai}
          </span>
          <span className="text-[9px] text-vibrant-dark/60 dark:text-slate-400 uppercase font-black tracking-widest mt-1.5">
            Laporan
          </span>
        </div>
        <div className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 p-4 rounded-2xl flex flex-col items-center justify-center text-center shadow-md transition-all hover:scale-102">
          <Users className="w-5 h-5 text-vibrant-cyan mb-1" />
          <span className="text-2xl font-black italic text-vibrant-dark dark:text-white leading-none mt-1">
            350+
          </span>
          <span className="text-[9px] text-vibrant-dark/60 dark:text-slate-400 uppercase font-black tracking-widest mt-1.5">
            Akseptor
          </span>
        </div>
        <div className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 p-4 rounded-2xl flex flex-col items-center justify-center text-center shadow-md transition-all hover:scale-102">
          <Compass className="w-5 h-5 text-vibrant-yellow mb-1" />
          <span className="text-2xl font-black italic text-vibrant-dark dark:text-white leading-none mt-1">
            100%
          </span>
          <span className="text-[9px] text-vibrant-dark/60 dark:text-slate-400 uppercase font-black tracking-widest mt-1.5">
            Target
          </span>
        </div>
      </div>

      {/* Professional Information & Contact */}
      <div className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-[2rem] p-5 shadow-md mt-5 space-y-4 transition-colors">
        <h4 className="text-xs font-black uppercase tracking-widest text-vibrant-orange border-b-2 border-vibrant-dark/10 dark:border-white/10 pb-2">
          Detail Kepegawaian & Kontak
        </h4>
        <div className="space-y-3.5 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-vibrant-dark/60 dark:text-slate-400 flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px]">
              <Award className="w-4 h-4 shrink-0 text-vibrant-orange" />
              <span>Instansi</span>
            </span>
            <span className="font-black text-vibrant-dark dark:text-white">BKKBN Kabupaten Sukabumi</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-vibrant-dark/60 dark:text-slate-400 flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px]">
              <Phone className="w-4 h-4 shrink-0 text-vibrant-cyan" />
              <span>Telepon</span>
            </span>
            <span className="font-black text-vibrant-dark dark:text-white">+62 812-3456-7890</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-vibrant-dark/60 dark:text-slate-400 flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px]">
              <Mail className="w-4 h-4 shrink-0 text-vibrant-yellow" />
              <span>Email</span>
            </span>
            <span className="font-black text-vibrant-dark dark:text-white">budi.plkb@bkkbn.go.id</span>
          </div>
        </div>
      </div>

      {/* App preferences / settings */}
      <div className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-[2rem] p-5 shadow-md mt-5 space-y-4 transition-colors">
        <h4 className="text-xs font-black uppercase tracking-widest text-vibrant-orange border-b-2 border-vibrant-dark/10 dark:border-white/10 pb-2 flex items-center gap-1.5">
          <Settings className="w-4 h-4 text-vibrant-orange" />
          <span>Pengaturan Aplikasi</span>
        </h4>
        
        <div className="space-y-3.5 text-xs">
          {/* Language Selector */}
          <div className="flex justify-between items-center">
            <span className="text-vibrant-dark/80 dark:text-slate-400 flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px]">
              <Languages className="w-4 h-4 shrink-0 text-vibrant-orange" />
              <span>Bahasa Aplikasi</span>
            </span>
            <div className="flex bg-vibrant-gray dark:bg-vibrant-dark p-1 rounded-xl border-2 border-vibrant-dark/20 dark:border-white/10">
              <button
                onClick={() => setLanguage('id')}
                className={`px-3.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                  language === 'id' 
                    ? 'bg-vibrant-orange text-white shadow-sm scale-102' 
                    : 'text-vibrant-dark/60 dark:text-slate-400 hover:text-vibrant-orange'
                }`}
              >
                Indonesian
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                  language === 'en' 
                    ? 'bg-vibrant-orange text-white shadow-sm scale-102' 
                    : 'text-vibrant-dark/60 dark:text-slate-400 hover:text-vibrant-orange'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Logout button */}
      <div className="mt-5 text-center">
        <button
          onClick={() => {
            if (confirm('Apakah Anda ingin keluar dari aplikasi?')) {
              alert('Fungsi Keluar disimulasikan. Terima kasih atas dedikasi Anda di lapangan!');
            }
          }}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 border-2 border-red-500 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-sm"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Keluar Akun</span>
        </button>
      </div>
    </div>
  );
}
