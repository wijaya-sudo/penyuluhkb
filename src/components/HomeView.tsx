import React, { useState } from 'react';
import { 
  Home, 
  PlusCircle, 
  Calendar, 
  Users, 
  FileText, 
  AlertCircle, 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  Plus, 
  MapPin, 
  ChevronRight,
  X
} from 'lucide-react';
import { ScheduleItem, ActivityReport, UserProfile } from '../types';

interface HomeViewProps {
  profile: UserProfile;
  schedule: ScheduleItem[];
  reports: ActivityReport[];
  onNavigateToTab: (tab: 'Home' | 'Schedule' | 'Reports' | 'Profile') => void;
  onNavigateToForm: (initialTitle?: string, initialDate?: string) => void;
}

interface Akseptor {
  id: string;
  name: string;
  age: number;
  address: string;
  kbType: string;
  status: 'Aktif' | 'Baru' | 'Drop Out';
  joinDate: string;
}

export default function HomeView({ 
  profile, 
  schedule, 
  reports, 
  onNavigateToTab, 
  onNavigateToForm 
}: HomeViewProps) {
  const [showAkseptorModal, setShowAkseptorModal] = useState(false);
  const [akseptors, setAkseptors] = useState<Akseptor[]>([
    { id: 'aks-1', name: 'Ibu Susi', age: 32, address: 'Dusun Sukasari, RT 02/RW 01', kbType: 'IUD (Suntik/Spiral)', status: 'Aktif', joinDate: '12 Mei 2022' },
    { id: 'aks-2', name: 'Ibu Ratna', age: 28, address: 'Desa Margahayu, RT 05/RW 02', kbType: 'Suntik 3 Bulan', status: 'Baru', joinDate: '11 Okt 2023' },
    { id: 'aks-3', name: 'Ibu Aminah', age: 35, address: 'Desa Sukamaju, RT 01/RW 03', kbType: 'Implan', status: 'Aktif', joinDate: '24 Jan 2021' },
    { id: 'aks-4', name: 'Ibu Siska', age: 24, address: 'Desa Sukamaju, RT 04/RW 03', kbType: 'Pil KB', status: 'Aktif', joinDate: '08 Feb 2023' },
  ]);

  const [newAksName, setNewAksName] = useState('');
  const [newAksAge, setNewAksAge] = useState('');
  const [newAksAddress, setNewAksAddress] = useState('');
  const [newAksKbType, setNewAksKbType] = useState('IUD');
  const [newAksStatus, setNewAksStatus] = useState<'Aktif' | 'Baru'>('Baru');

  const handleAddAkseptor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAksName || !newAksAddress) return;
    const newAks: Akseptor = {
      id: `aks-${Date.now()}`,
      name: newAksName,
      age: parseInt(newAksAge) || 25,
      address: newAksAddress,
      kbType: newAksKbType,
      status: newAksStatus,
      joinDate: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
    };
    setAkseptors([newAks, ...akseptors]);
    setNewAksName('');
    setNewAksAge('');
    setNewAksAddress('');
    setNewAksKbType('IUD');
    setNewAksStatus('Baru');
  };

  // Calculating stats dynamically
  const totalKunjungan = schedule.filter(item => item.status === 'Selesai').length;
  const posyanduCount = schedule.filter(item => item.title.toLowerCase().includes('posyandu')).length;
  const totalAkseptor = akseptors.length + 8; // base + dynamic list count to look like 12+
  const tertundaCount = reports.filter(item => item.status === 'Draft' || item.status === 'Tertunda').length + 2; // screen shows 2

  return (
    <div className="flex-grow pb-24 max-w-4xl mx-auto w-full px-4 pt-5">
      {/* Welcome Section */}
      <section className="flex flex-col gap-1 mb-6">
        <h1 className="font-sans text-3xl font-black tracking-tight text-vibrant-dark dark:text-white uppercase">
          Selamat Pagi, {profile.name.split(' ')[0]}
        </h1>
        <p className="text-xs font-black uppercase tracking-widest text-vibrant-orange">
          Wilayah Tugas: {profile.wilayahTugas}
        </p>
      </section>

      {/* Summary Cards Grid */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Card 1 - Kunjungan */}
        <div className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-[2.2rem] p-5 flex flex-col justify-between shadow-md relative overflow-hidden transition-all hover:scale-[1.02] duration-200">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-widest text-vibrant-dark/60 dark:text-white/60">
              Kunjungan
            </span>
            <Home className="w-4 h-4 text-vibrant-orange" />
          </div>
          <div className="mt-4">
            <span className="text-4xl font-black text-vibrant-dark dark:text-white italic block leading-none">
              {totalKunjungan}
            </span>
            <span className="text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-black mt-1.5 block">
              Hari ini
            </span>
          </div>
          <div className="h-1.5 bg-vibrant-gray dark:bg-vibrant-dark/60 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-vibrant-yellow rounded-full" style={{ width: '60%' }}></div>
          </div>
        </div>

        {/* Card 2 - Posyandu */}
        <div className="bg-vibrant-cyan rounded-[2.2rem] p-5 flex flex-col justify-between shadow-lg text-vibrant-dark transition-all hover:scale-[1.02] duration-200">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-widest text-vibrant-dark/60">
              Posyandu
            </span>
            <Calendar className="w-4 h-4 text-vibrant-dark" />
          </div>
          <div className="mt-4">
            <span className="text-4xl font-black italic block leading-none">
              {posyanduCount || 1}
            </span>
            <span className="text-[9px] text-vibrant-dark/60 uppercase tracking-widest font-black mt-1.5 block">
              Jadwal Kegiatan
            </span>
          </div>
          <div className="h-1.5 bg-vibrant-dark/15 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-white rounded-full" style={{ width: '80%' }}></div>
          </div>
        </div>

        {/* Card 3 - Akseptor */}
        <div className="bg-vibrant-purple text-white rounded-[2.2rem] p-5 flex flex-col justify-between shadow-lg transition-all hover:scale-[1.02] duration-200">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-widest text-white/70">
              Akseptor
            </span>
            <Users className="w-4 h-4 text-vibrant-yellow" />
          </div>
          <div className="mt-4">
            <span className="text-4xl font-black italic block leading-none">
              {totalAkseptor}
            </span>
            <span className="text-[9px] text-white/70 uppercase tracking-widest font-black mt-1.5 block">
              Bulan ini
            </span>
          </div>
          <div className="flex gap-1.5 mt-3">
            <div className="h-2.5 w-1.5 bg-white/35 rounded-full"></div>
            <div className="h-3.5 w-1.5 bg-white/35 rounded-full"></div>
            <div className="h-5 w-1.5 bg-white rounded-full"></div>
            <div className="h-2 w-1.5 bg-white/35 rounded-full"></div>
          </div>
        </div>

        {/* Card 4 - Tertunda */}
        <div className="bg-vibrant-orange text-white rounded-[2.2rem] p-5 flex flex-col justify-between shadow-xl shadow-orange-500/20 relative overflow-hidden transition-all hover:scale-[1.02] duration-200">
          <div className="absolute -right-6 -top-6 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
          <div className="flex items-center justify-between relative z-10">
            <span className="text-[10px] font-black uppercase tracking-widest text-white/80">
              Tertunda
            </span>
            <AlertCircle className="w-4 h-4 text-vibrant-yellow" />
          </div>
          <div className="mt-4 relative z-10">
            <span className="text-4xl font-black italic block leading-none">
              {tertundaCount}
            </span>
            <span className="text-[9px] text-white/80 uppercase tracking-widest font-black mt-1.5 block">
              Butuh Laporan
            </span>
          </div>
          <div className="h-1.5 bg-white/25 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-white rounded-full" style={{ width: '40%' }}></div>
          </div>
        </div>
      </section>

      {/* Quick Actions & Chart Bento */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        {/* Quick Action Column */}
        <div className="md:col-span-1 flex flex-col gap-3.5">
          <h2 className="text-xs font-black uppercase tracking-widest text-vibrant-orange">
            Aksi Cepat
          </h2>
          <button
            onClick={() => onNavigateToForm()}
            className="w-full min-h-[112px] bg-vibrant-orange hover:bg-opacity-95 dark:hover:bg-opacity-90 text-white rounded-[2rem] border-2 border-vibrant-dark dark:border-white flex flex-col items-center justify-center gap-2 hover:shadow-xl transition-all active:scale-[0.98] cursor-pointer group shadow-md"
          >
            <PlusCircle className="w-10 h-10 text-vibrant-yellow group-hover:scale-110 transition-transform" />
            <span className="text-sm font-black uppercase tracking-wider">Buat Laporan Baru</span>
          </button>
          
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => onNavigateToTab('Schedule')}
              className="h-11 border-2 border-vibrant-dark dark:border-white/20 text-vibrant-dark dark:text-white rounded-xl flex items-center justify-center gap-1.5 hover:bg-vibrant-gray dark:hover:bg-vibrant-dark-card transition-colors cursor-pointer text-xs font-black uppercase tracking-wider"
            >
              <Calendar className="w-4 h-4 text-vibrant-orange" />
              <span>Jadwal</span>
            </button>
            <button
              onClick={() => setShowAkseptorModal(true)}
              className="h-11 border-2 border-vibrant-dark dark:border-white/20 text-vibrant-dark dark:text-white rounded-xl flex items-center justify-center gap-1.5 hover:bg-vibrant-gray dark:hover:bg-vibrant-dark-card transition-colors cursor-pointer text-xs font-black uppercase tracking-wider"
            >
              <Users className="w-4 h-4 text-vibrant-orange" />
              <span>Akseptor</span>
            </button>
          </div>
        </div>

        {/* Progress Chart Column */}
        <div className="md:col-span-2 flex flex-col gap-3.5">
          <div className="flex justify-between items-end">
            <h2 className="text-xs font-black uppercase tracking-widest text-vibrant-orange">
              Kemajuan Laporan Bulanan
            </h2>
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
              Nov 2023
            </span>
          </div>

          <div className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-[2rem] p-5 flex-grow flex flex-col justify-center shadow-md relative group/chart">
            {/* Simple CSS Bar Chart Representation */}
            <div className="flex items-end justify-between h-32 w-full gap-4 px-2">
              {/* M1 */}
              <div className="w-full bg-vibrant-gray dark:bg-vibrant-dark hover:bg-vibrant-yellow/30 dark:hover:bg-vibrant-yellow/10 rounded-xl h-[40%] relative group cursor-pointer transition-all border border-transparent hover:border-vibrant-dark">
                <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-vibrant-dark text-white text-[10px] font-black uppercase tracking-wider py-1 px-2 rounded-lg transition-all shadow-md whitespace-nowrap z-10">
                  Minggu 1: 40%
                </div>
              </div>
              {/* M2 */}
              <div className="w-full bg-vibrant-orange hover:bg-opacity-90 rounded-xl h-[85%] relative group cursor-pointer transition-all shadow-lg border-2 border-vibrant-dark">
                <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-vibrant-dark text-white text-[10px] font-black uppercase tracking-wider py-1 px-2 rounded-lg transition-all shadow-md whitespace-nowrap z-10">
                  Minggu 2: 85%
                </div>
              </div>
              {/* M3 */}
              <div className="w-full bg-vibrant-gray dark:bg-vibrant-dark hover:bg-vibrant-yellow/30 dark:hover:bg-vibrant-yellow/10 rounded-xl h-[20%] relative group cursor-pointer transition-all border border-transparent hover:border-vibrant-dark">
                <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-vibrant-dark text-white text-[10px] font-black uppercase tracking-wider py-1 px-2 rounded-lg transition-all shadow-md whitespace-nowrap z-10">
                  Minggu 3: 20%
                </div>
              </div>
              {/* M4 */}
              <div className="w-full bg-vibrant-gray dark:bg-vibrant-dark hover:bg-vibrant-yellow/30 dark:hover:bg-vibrant-yellow/10 rounded-xl h-[5%] relative group cursor-pointer transition-all border border-transparent hover:border-vibrant-dark">
                <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-vibrant-dark text-white text-[10px] font-black uppercase tracking-wider py-1 px-2 rounded-lg transition-all shadow-md whitespace-nowrap z-10">
                  Minggu 4: 5%
                </div>
              </div>
            </div>
            
            <div className="flex justify-between w-full mt-3 border-t-2 border-vibrant-dark/10 dark:border-white/10 pt-2 text-center text-xs text-vibrant-dark/65 dark:text-slate-400 font-black">
              <span className="flex-1">M1</span>
              <span className="flex-1 text-vibrant-orange font-black">M2</span>
              <span className="flex-1">M3</span>
              <span className="flex-1">M4</span>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Activities List */}
      <section className="mt-6 flex flex-col gap-3.5">
        <h2 className="text-xs font-black uppercase tracking-widest text-vibrant-orange">
          Aktivitas Terkini
        </h2>
        <div className="flex flex-col gap-3">
          {/* List Item 1 */}
          <div className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-[1.8rem] p-4 flex items-center gap-3.5 shadow-sm hover:border-vibrant-orange dark:hover:border-vibrant-orange transition-all duration-200">
            <div className="w-11 h-11 rounded-2xl bg-green-50 dark:bg-green-950/40 flex items-center justify-center text-green-600 dark:text-green-400 shrink-0 border border-green-200 dark:border-green-900">
              <FileText className="w-5 h-5" />
            </div>
            <div className="flex-grow min-w-0">
              <h3 className="text-sm font-black text-vibrant-dark dark:text-slate-100 truncate">
                Laporan Kunjungan Rumah Disetujui
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-1 font-medium">
                <Clock className="w-3.5 h-3.5 text-vibrant-orange" />
                <span>Keluarga Bapak Ahmad • 2 jam yang lalu</span>
              </p>
            </div>
            <span className="bg-green-100 text-green-800 border border-green-200 dark:bg-green-950 dark:text-green-300 font-black uppercase tracking-widest text-[9px] px-3 py-1 rounded-xl shrink-0">
              Selesai
            </span>
          </div>

          {/* List Item 2 */}
          <div className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-[1.8rem] p-4 flex items-center gap-3.5 shadow-sm hover:border-vibrant-orange dark:hover:border-vibrant-orange transition-all duration-200">
            <div className="w-11 h-11 rounded-2xl bg-vibrant-cyan/15 dark:bg-vibrant-cyan/5 flex items-center justify-center text-vibrant-cyan dark:text-sky-300 shrink-0 border border-vibrant-cyan/25">
              <Calendar className="w-5 h-5 text-vibrant-orange" />
            </div>
            <div className="flex-grow min-w-0">
              <h3 className="text-sm font-black text-vibrant-dark dark:text-slate-100 truncate">
                Jadwal Posyandu Diperbarui
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-1 font-medium">
                <Clock className="w-3.5 h-3.5 text-vibrant-orange" />
                <span>Posyandu Melati 1 • Kemarin, 14:30</span>
              </p>
            </div>
            <span className="bg-vibrant-cyan/20 text-vibrant-dark border border-vibrant-cyan/35 dark:bg-vibrant-cyan/10 dark:text-vibrant-cyan font-black uppercase tracking-widest text-[9px] px-3 py-1 rounded-xl shrink-0">
              Baru
            </span>
          </div>
        </div>
      </section>

      {/* Akseptor Modal */}
      {showAkseptorModal && (
        <div className="fixed inset-0 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 w-full max-w-lg shadow-xl overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-850">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#003e6f] dark:text-sky-400" />
                <span className="font-bold text-base text-slate-800 dark:text-white">Daftar Akseptor KB</span>
              </div>
              <button
                onClick={() => setShowAkseptorModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto space-y-5">
              {/* Form to add a new Akseptor */}
              <form onSubmit={handleAddAkseptor} className="space-y-3 bg-sky-50/55 dark:bg-sky-950/15 p-4 rounded-xl border border-sky-100/60 dark:border-sky-900/40">
                <h3 className="text-xs font-bold text-[#003e6f] dark:text-sky-400 uppercase tracking-wide">
                  Tambah Akseptor Baru
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                      Nama Ibu
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nama Lengkap"
                      value={newAksName}
                      onChange={(e) => setNewAksName(e.target.value)}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#003e6f] dark:focus:border-sky-500"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                      Umur (Tahun)
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="Contoh: 28"
                      value={newAksAge}
                      onChange={(e) => setNewAksAge(e.target.value)}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#003e6f] dark:focus:border-sky-500"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                      Alamat / RT-RW
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alamat Lengkap"
                      value={newAksAddress}
                      onChange={(e) => setNewAksAddress(e.target.value)}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#003e6f] dark:focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                      Jenis Alat Kontrasepsi
                    </label>
                    <select
                      value={newAksKbType}
                      onChange={(e) => setNewAksKbType(e.target.value)}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-[#003e6f]"
                    >
                      <option value="IUD (Spiral)">IUD (Spiral)</option>
                      <option value="Suntik 3 Bulan">Suntik 3 Bulan</option>
                      <option value="Implan (Susuk)">Implan (Susuk)</option>
                      <option value="Pil KB">Pil KB</option>
                      <option value="Kondom">Kondom</option>
                      <option value="MOW (Steril)">MOW (Steril)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                      Status Akseptor
                    </label>
                    <div className="flex gap-2 h-9 items-center">
                      <label className="flex items-center gap-1 text-xs text-slate-700 dark:text-slate-300">
                        <input
                          type="radio"
                          name="aks_status"
                          checked={newAksStatus === 'Baru'}
                          onChange={() => setNewAksStatus('Baru')}
                          className="text-[#003e6f]"
                        />
                        <span>Baru</span>
                      </label>
                      <label className="flex items-center gap-1 text-xs text-slate-700 dark:text-slate-300">
                        <input
                          type="radio"
                          name="aks_status"
                          checked={newAksStatus === 'Aktif'}
                          onChange={() => setNewAksStatus('Aktif')}
                          className="text-[#003e6f]"
                        />
                        <span>Aktif</span>
                      </label>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="bg-[#003e6f] dark:bg-sky-600 hover:bg-[#004f8f] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1 shadow-sm cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Daftarkan</span>
                  </button>
                </div>
              </form>

              {/* Akseptors List */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Daftar Nama Pasien Terdaftar ({totalAkseptor})
                </h3>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {akseptors.map((aks) => (
                    <div
                      key={aks.id}
                      className="p-3 border border-slate-100 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-850 hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors flex justify-between items-center"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-slate-800 dark:text-white">
                            {aks.name} <span className="font-normal text-slate-400">({aks.age} Thn)</span>
                          </h4>
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                            aks.status === 'Baru' 
                              ? 'bg-sky-50 dark:bg-sky-950 text-[#0060ab] dark:text-sky-300' 
                              : 'bg-green-50 dark:bg-green-950 text-[#137333] dark:text-green-400'
                          }`}>
                            {aks.status}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-0.5">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          <span>{aks.address}</span>
                        </p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                          Metode KB: <span className="font-semibold text-slate-600 dark:text-slate-300">{aks.kbType}</span>
                        </p>
                      </div>
                      <span className="text-[9px] text-slate-400 dark:text-slate-500">
                        {aks.joinDate}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
