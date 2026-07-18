import React, { useState } from 'react';
import { 
  FileText, 
  Filter, 
  FileDown, 
  Camera, 
  X, 
  Calendar, 
  MapPin, 
  ChevronRight, 
  Check, 
  Printer, 
  AlertCircle 
} from 'lucide-react';
import { ActivityReport, ScheduleItem } from '../types';
import { documentationPresets } from '../data/initialData';

interface ReportsViewProps {
  reports: ActivityReport[];
  onSubmitReport: (newReport: ActivityReport) => void;
  onDeleteReport: (id: string) => void;
  activeSubTab: 'List' | 'Form';
  onSubTabChange: (tab: 'List' | 'Form') => void;
  editingActivity?: ScheduleItem | null;
  onCancelEditingActivity: () => void;
}

export default function ReportsView({ 
  reports, 
  onSubmitReport, 
  onDeleteReport,
  activeSubTab,
  onSubTabChange,
  editingActivity,
  onCancelEditingActivity
}: ReportsViewProps) {
  // Filter and search state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | 'Selesai' | 'Draft'>('Semua');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  // Form States
  const [formTitle, setFormTitle] = useState('');
  const [formDate, setFormDate] = useState(new Date().toISOString().split('T')[0]);
  const [formLocation, setFormLocation] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formImages, setFormImages] = useState<string[]>([
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBVjB-xpoJPE9RdWL01f78Zh0r6ai-QcUAR-knAdHPi2KZxmSpo0uDlqu7V9hQ4CTeebp3doQOd58OmqHJ-bwo3lEn595Snc7R7vGKW3CS-orGTTtRnqNv2akT1gtocTLl_MjNaoI1wNCTWNB4XdkdEWVTEiUexgxxv5X2Jp0COXFmQ9WkB5IBB3TNpmdc8Obzpuzt8ORgRMaCsNeDUt8YGvoqt38zgMtFourA7hhI4xN8uWVrpscaipGtlLz3X0xAMCSeGBiD1c_HF',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBMWaNvRA-oI3DbRpW9k_1cvMQAFo2VgSKsmJ5aaM6Sx3fWlZhQ1VmTnSX8p7GRJ-_O-ujWCTy0XOwu-kB11nEC0Yh-VtE4tYK8W_kurNjPG84RLIuIbbbqfKmtTPV6hpaUeEInaRDZ5vpCPBWBUWlYEnzLMLz-BBP2aqp8LK3HzSFbCgBqVzpm5SV31peU1qhInry3GodSMrn01JTF-DFPOA6Hy7mP7MWj4Ql9A1NOTVzTCXz5iFx2nHOOtofNI7O5Hm1mTMUQQEPw'
  ]);

  // Photo Selector Modal
  const [showPhotoSelector, setShowPhotoSelector] = useState(false);

  // PDF Preview Modal State
  const [previewPdfReport, setPreviewPdfReport] = useState<ActivityReport | null>(null);

  // Sync Form if we are editing/filling report from an activity
  React.useEffect(() => {
    if (editingActivity) {
      setFormTitle(editingActivity.title);
      setFormDate(editingActivity.date);
      setFormLocation(editingActivity.location);
      setFormDescription(''); // clear for fresh entry
      // Default to 1 mock photo for new report
      setFormImages([documentationPresets[0].url]);
    } else {
      // Set to some default value matching Screen 2 if empty
      if (!formTitle) {
        setFormTitle('Penyuluhan Stunting Desa Margahayu');
        setFormDate('2023-10-24');
        setFormLocation('Balai Desa Margahayu');
      }
    }
  }, [editingActivity]);

  const handleRemovePhoto = (indexToRemove: number) => {
    setFormImages(formImages.filter((_, idx) => idx !== indexToRemove));
  };

  const handleAddPhotoPreset = (url: string) => {
    if (formImages.length >= 4) {
      alert('Maksimal 4 foto dokumentasi');
      return;
    }
    setFormImages([...formImages, url]);
    setShowPhotoSelector(false);
  };

  const handleSubmit = (e: React.FormEvent, isDraft = false) => {
    e.preventDefault();
    if (!formTitle || !formDescription || !formLocation) {
      alert('Mohon lengkapi judul, tempat, dan deskripsi laporan!');
      return;
    }

    const newReport: ActivityReport = {
      id: editingActivity?.reportId || `rep-${Date.now()}`,
      title: formTitle,
      date: formDate,
      location: formLocation,
      description: formDescription,
      images: formImages,
      status: isDraft ? 'Draft' : 'Selesai',
      activityId: editingActivity?.id
    };

    onSubmitReport(newReport);
    onCancelEditingActivity();
    
    // Clear form for future
    setFormTitle('');
    setFormDescription('');
    setFormImages([]);
    
    // Swap back to list view
    onSubTabChange('List');
  };

  // Filter logic
  const filteredReports = reports.filter(rep => {
    const matchesSearch = rep.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          rep.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'Semua' || 
                          (statusFilter === 'Selesai' && rep.status === 'Selesai') ||
                          (statusFilter === 'Draft' && rep.status === 'Draft');

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex-grow pb-24 max-w-3xl mx-auto w-full px-4 pt-4">
      {/* Sub tabs: List and Form */}
      <div className="flex bg-vibrant-gray dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 p-1.5 rounded-2xl mb-6">
        <button
          onClick={() => {
            onCancelEditingActivity();
            onSubTabChange('List');
          }}
          className={`flex-1 py-2 text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
            activeSubTab === 'List'
              ? 'bg-vibrant-orange text-white shadow-md font-black italic scale-102'
              : 'text-vibrant-dark/70 dark:text-slate-400 hover:text-vibrant-orange'
          }`}
        >
          Daftar Laporan
        </button>
        <button
          onClick={() => {
            onSubTabChange('Form');
          }}
          className={`flex-1 py-2 text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
            activeSubTab === 'Form'
              ? 'bg-vibrant-orange text-white shadow-md font-black italic scale-102'
              : 'text-vibrant-dark/70 dark:text-slate-400 hover:text-vibrant-orange'
          }`}
        >
          {editingActivity ? 'Buat Laporan Baru' : 'Form Laporan'}
        </button>
      </div>

      {activeSubTab === 'List' ? (
        <div className="space-y-5 animate-in fade-in duration-200">
          {/* Summary Section */}
          <section className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-[2rem] p-6 shadow-md">
            <h2 className="text-xs font-black uppercase tracking-widest text-vibrant-orange mb-3">Ringkasan Laporan</h2>
            
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Bulan Oktober 2023</span>
              
              <div className="relative">
                <button 
                  onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                  className="text-vibrant-orange hover:text-orange-600 font-black text-xs flex items-center gap-1.5 cursor-pointer bg-white dark:bg-vibrant-dark-card py-1.5 px-3 rounded-xl border-2 border-vibrant-dark dark:border-white/20"
                >
                  <Filter className="w-3.5 h-3.5" />
                  <span>Filter: {statusFilter}</span>
                </button>

                {showFilterDropdown && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowFilterDropdown(false)} />
                    <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-xl shadow-lg py-1.5 z-20 animate-in fade-in zoom-in-95 duration-100">
                      {(['Semua', 'Selesai', 'Draft'] as const).map((opt) => (
                        <button
                          key={opt}
                          onClick={() => {
                            setStatusFilter(opt);
                            setShowFilterDropdown(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-xs font-black uppercase tracking-wider hover:bg-vibrant-gray dark:hover:bg-vibrant-dark flex justify-between items-center ${
                            statusFilter === opt ? 'text-vibrant-orange font-black' : 'text-vibrant-dark dark:text-slate-300'
                          }`}
                        >
                          <span>{opt}</span>
                          {statusFilter === opt && <Check className="w-3.5 h-3.5" />}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="bg-vibrant-gray dark:bg-vibrant-dark p-3.5 rounded-2xl border border-vibrant-dark/10 dark:border-white/10">
                <p className="text-[10px] font-black text-vibrant-dark/60 dark:text-slate-400 uppercase tracking-widest mb-1">Total Kegiatan</p>
                <p className="text-3xl font-black italic text-vibrant-dark dark:text-vibrant-yellow">{reports.length + 21}</p>
              </div>
              <div className="bg-vibrant-gray dark:bg-vibrant-dark p-3.5 rounded-2xl border border-vibrant-dark/10 dark:border-white/10">
                <p className="text-[10px] font-black text-vibrant-dark/60 dark:text-slate-400 uppercase tracking-widest mb-1">Laporan Terkirim</p>
                <p className="text-3xl font-black italic text-vibrant-cyan">{reports.filter(r => r.status === 'Selesai').length + 21}</p>
              </div>
            </div>
          </section>

          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Cari laporan berdasarkan judul atau lokasi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white dark:bg-vibrant-dark border-2 border-vibrant-dark dark:border-white/20 rounded-2xl px-4 py-2.5 text-xs text-vibrant-dark dark:text-white placeholder-slate-400 focus:outline-none focus:border-vibrant-orange focus:dark:border-vibrant-orange shadow-sm font-medium"
            />
          </div>

          {/* Report List */}
          <section className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-vibrant-orange">Daftar Laporan</h3>
            
            {filteredReports.length === 0 ? (
              <div className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-[2rem] p-8 text-center shadow-md">
                <FileText className="w-10 h-10 text-vibrant-orange mx-auto mb-2" />
                <h3 className="text-sm font-black uppercase tracking-wider text-vibrant-dark dark:text-slate-300">Tidak ada laporan ditemukan</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">Coba sesuaikan kata kunci atau filter status Anda.</p>
              </div>
            ) : (
              filteredReports.map((report) => (
                <div
                  key={report.id}
                  className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-[1.8rem] overflow-hidden shadow-md flex flex-col group hover:scale-[1.01] transition-all duration-200"
                >
                  <div className="flex relative">
                    {/* Status Accent Bar */}
                    <div className={`w-1.5 absolute left-0 top-0 bottom-0 ${
                      report.status === 'Selesai' ? 'bg-green-500' : 'bg-vibrant-yellow'
                    }`} />
                    
                    <div className="p-4 pl-6 flex gap-4 w-full">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-vibrant-gray dark:bg-vibrant-dark shrink-0 border border-vibrant-dark/10 dark:border-white/10 flex items-center justify-center">
                        {report.images && report.images.length > 0 ? (
                          <img
                            alt={report.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            src={report.images[0]}
                          />
                        ) : (
                          <FileText className="w-6 h-6 text-vibrant-dark/40" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-1">
                          <h4 className="font-black text-sm text-vibrant-dark dark:text-white truncate">
                            {report.title}
                          </h4>
                          <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-xl shrink-0 ${
                            report.status === 'Selesai' 
                              ? 'bg-green-100 text-green-800 border border-green-200 dark:bg-green-950 dark:text-green-300' 
                              : 'bg-vibrant-yellow/30 text-vibrant-dark border border-vibrant-yellow/65 dark:bg-vibrant-yellow/10 dark:text-vibrant-yellow'
                          }`}>
                            {report.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-vibrant-dark/80 dark:text-slate-400 mt-2 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-vibrant-orange shrink-0" />
                          <span className="text-[11px]">
                            {new Date(report.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-vibrant-dark/80 dark:text-slate-400 mt-1 font-medium">
                          <MapPin className="w-3.5 h-3.5 text-vibrant-orange shrink-0" />
                          <span className="text-[11px] truncate">{report.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Bar */}
                  <div className="border-t-2 border-vibrant-dark/10 dark:border-white/10 p-3 bg-vibrant-gray dark:bg-vibrant-dark/30 flex justify-between items-center px-5">
                    <button
                      onClick={() => {
                        if (confirm('Apakah Anda yakin ingin menghapus laporan ini?')) {
                          onDeleteReport(report.id);
                        }
                      }}
                      className="text-[10px] uppercase tracking-wider text-red-500 hover:text-red-700 font-black py-1 px-2 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg"
                    >
                      Hapus
                    </button>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setPreviewPdfReport(report);
                        }}
                        className="h-9 px-3.5 border-2 border-vibrant-dark dark:border-white/20 text-vibrant-dark dark:text-white font-black rounded-xl flex items-center justify-center gap-1.5 hover:bg-vibrant-gray dark:hover:bg-vibrant-dark/50 transition-all text-xs uppercase tracking-wider cursor-pointer shadow-sm"
                      >
                        <FileDown className="w-3.5 h-3.5 text-vibrant-orange" />
                        <span>Unduh PDF</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </section>
        </div>
      ) : (
        /* FORM VIEW */
        <div className="bg-white dark:bg-vibrant-dark-card rounded-[2rem] border-2 border-vibrant-dark dark:border-white/20 p-6 shadow-md animate-in fade-in duration-200">
          <div className="mb-6 border-l-4 border-vibrant-orange pl-4 py-1 flex justify-between items-start">
            <div>
              <h2 className="text-base font-black text-vibrant-dark dark:text-white uppercase tracking-wider">Form Laporan Kegiatan</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">Isi laporan hasil kunjungan atau kegiatan penyuluhan hari ini.</p>
            </div>
            {editingActivity && (
              <button
                onClick={onCancelEditingActivity}
                className="text-xs text-red-500 hover:text-red-600 dark:text-red-400 font-black flex items-center gap-1 bg-red-50 dark:bg-red-950/40 px-3 py-1.5 rounded-xl border border-red-200 cursor-pointer transition-colors"
              >
                Batal Pengisian
              </button>
            )}
          </div>

          <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-5">
            {/* Read-only Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-vibrant-gray dark:bg-vibrant-dark border-2 border-vibrant-dark/20 dark:border-white/10 rounded-2xl p-4 flex flex-col">
                <label className="text-[10px] font-black text-vibrant-dark/60 dark:text-slate-400 mb-1.5 uppercase tracking-widest">Judul Kegiatan</label>
                {editingActivity ? (
                  <p className="text-xs text-vibrant-dark dark:text-white font-black uppercase tracking-wide">{formTitle}</p>
                ) : (
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-xl px-2.5 py-1.5 text-xs text-vibrant-dark dark:text-white font-bold focus:outline-none focus:border-vibrant-orange"
                  />
                )}
              </div>
              <div className="bg-vibrant-gray dark:bg-vibrant-dark border-2 border-vibrant-dark/20 dark:border-white/10 rounded-2xl p-4 flex flex-col">
                <label className="text-[10px] font-black text-vibrant-dark/60 dark:text-slate-400 mb-1.5 uppercase tracking-widest">Tanggal & Tempat</label>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-vibrant-orange shrink-0" />
                    {editingActivity ? (
                      <p className="text-xs text-vibrant-dark dark:text-white font-black">{formDate}</p>
                    ) : (
                      <input
                        type="date"
                        required
                        value={formDate}
                        onChange={(e) => setFormDate(e.target.value)}
                        className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-xl px-2.5 py-1 text-xs text-vibrant-dark dark:text-white font-bold focus:outline-none focus:border-vibrant-orange"
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-vibrant-orange shrink-0" />
                    {editingActivity ? (
                      <p className="text-xs text-vibrant-dark dark:text-white font-black">{formLocation}</p>
                    ) : (
                      <input
                        type="text"
                        required
                        value={formLocation}
                        onChange={(e) => setFormLocation(e.target.value)}
                        placeholder="Lokasi Kegiatan"
                        className="bg-white dark:bg-vibrant-dark-card border-2 border-vibrant-dark dark:border-white/20 rounded-xl px-2.5 py-1 text-xs text-vibrant-dark dark:text-white font-bold focus:outline-none focus:border-vibrant-orange"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Deskripsi Textarea */}
            <div className="flex flex-col">
              <label className="text-xs font-black text-vibrant-dark/80 dark:text-slate-300 mb-2 uppercase tracking-widest" htmlFor="deskripsi">
                Deskripsi Kegiatan / Hasil *
              </label>
              <textarea
                id="deskripsi"
                required
                className="w-full bg-white dark:bg-vibrant-dark border-2 border-vibrant-dark/20 dark:border-white/10 rounded-2xl p-4 text-xs text-vibrant-dark dark:text-white placeholder-slate-400 focus:border-vibrant-orange focus:outline-none resize-y min-h-[140px] leading-relaxed font-medium"
                placeholder="Jelaskan secara singkat hasil penyuluhan, jumlah peserta, dan catatan penting..."
                rows={5}
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
              />
            </div>

            {/* Photo Upload Section */}
            <div className="flex flex-col">
              <label className="text-xs font-black text-vibrant-dark/80 dark:text-slate-300 mb-2 uppercase tracking-widest">Unggah Foto Dokumentasi</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {/* Upload Button Placeholder */}
                <button
                  type="button"
                  onClick={() => setShowPhotoSelector(true)}
                  className="border-2 border-dashed border-vibrant-dark/20 dark:border-white/20 rounded-2xl flex flex-col items-center justify-center h-28 bg-vibrant-gray dark:bg-vibrant-dark/40 hover:bg-vibrant-yellow/10 transition-colors focus:outline-none cursor-pointer group"
                >
                  <Camera className="w-6 h-6 text-vibrant-orange group-hover:scale-110 transition-transform duration-200" />
                  <span className="text-[11px] font-black text-vibrant-dark/65 dark:text-slate-400 mt-2 uppercase tracking-wider">Ambil Foto</span>
                </button>

                {/* Thumbnails */}
                {formImages.map((imgUrl, index) => (
                  <div
                    key={index}
                    className="relative rounded-2xl overflow-hidden h-28 border-2 border-vibrant-dark dark:border-white/20 group shadow-sm"
                  >
                    <img
                      alt={`Dokumentasi ${index + 1}`}
                      className="w-full h-full object-cover"
                      src={imgUrl}
                    />
                    <button
                      type="button"
                      aria-label="Hapus Foto"
                      onClick={() => handleRemovePhoto(index)}
                      className="absolute top-1.5 right-1.5 w-6 h-6 bg-vibrant-dark/80 rounded-full flex items-center justify-center text-white hover:bg-red-605 transition-colors cursor-pointer border border-white/20 animate-in fade-in"
                    >
                      <X className="w-3.5 h-3.5 text-white" />
                    </button>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-2 font-medium">Maksimal 4 foto, format JPG/PNG.</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row-reverse gap-3 pt-4 border-t-2 border-vibrant-dark/10 dark:border-white/10">
              <button
                type="submit"
                className="h-10 px-5 bg-vibrant-orange border-2 border-vibrant-dark text-white font-black rounded-xl text-xs uppercase tracking-wider shadow-md shadow-orange-500/20 flex items-center justify-center cursor-pointer transition-transform hover:scale-[1.01]"
              >
                Simpan Laporan
              </button>
              <button
                type="button"
                onClick={(e) => {
                  handleSubmit(e, true);
                }}
                className="h-10 px-5 border-2 border-vibrant-dark dark:border-white/20 text-vibrant-dark dark:text-white rounded-xl font-black text-xs uppercase tracking-wider hover:bg-vibrant-gray dark:hover:bg-vibrant-dark/50 transition-all flex items-center justify-center cursor-pointer"
              >
                Simpan Sebagai Draft
              </button>
            </div>
          </form>

          {/* Photo Preset Selector Overlay */}
          {showPhotoSelector && (
            <div className="fixed inset-0 bg-vibrant-dark/60 dark:bg-vibrant-dark/85 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
              <div className="bg-white dark:bg-vibrant-dark-card rounded-[2rem] border-2 border-vibrant-dark dark:border-white/30 w-full max-w-md shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-200">
                <div className="px-5 py-4 border-b-2 border-vibrant-dark/10 dark:border-white/10 flex justify-between items-center bg-vibrant-gray dark:bg-vibrant-dark/50">
                  <span className="font-black text-sm text-vibrant-dark dark:text-white uppercase tracking-wider">Pilih Foto Dokumentasi Lapangan</span>
                  <button
                    type="button"
                    onClick={() => setShowPhotoSelector(false)}
                    className="text-vibrant-dark hover:text-vibrant-orange dark:text-slate-400 dark:hover:text-vibrant-orange p-1 rounded-full cursor-pointer transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-5 overflow-y-auto grid grid-cols-2 gap-3 max-h-[60vh]">
                  {documentationPresets.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAddPhotoPreset(preset.url)}
                      className="group flex flex-col border-2 border-vibrant-dark dark:border-white/20 rounded-2xl overflow-hidden text-left bg-vibrant-gray dark:bg-vibrant-dark hover:border-vibrant-orange transition-all shadow-sm cursor-pointer"
                    >
                      <div className="h-24 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                        <img
                          src={preset.url}
                          alt={preset.label}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <span className="p-2 text-[10px] font-black text-vibrant-dark/80 dark:text-slate-400 truncate w-full block uppercase tracking-wide">
                        {preset.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Official PDF Document Preview Modal */}
      {previewPdfReport && (
        <div className="fixed inset-0 bg-slate-900/70 dark:bg-slate-950/95 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl border border-slate-300 w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh] text-slate-900 animate-in zoom-in-95 duration-200">
            {/* Modal Actions Header */}
            <div className="px-5 py-3.5 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <span className="font-bold text-xs text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#003e6f]" />
                Pratinjau Surat Laporan PDF BKKBN
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="bg-[#003e6f] hover:bg-[#004e87] text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-sm cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak Surat</span>
                </button>
                <button
                  onClick={() => setPreviewPdfReport(null)}
                  className="text-slate-500 hover:bg-slate-200 p-1.5 rounded-full cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Official Government Document Sheet */}
            <div className="p-8 overflow-y-auto flex-grow bg-slate-100 flex justify-center">
              <div className="bg-white w-[595px] min-h-[842px] border border-slate-300 shadow-md p-10 font-serif text-xs text-black leading-relaxed flex flex-col justify-between">
                <div>
                  {/* Kop Surat (Letterhead) */}
                  <div className="text-center border-b-2 border-black pb-4 mb-6 flex flex-col items-center">
                    <h1 className="font-bold text-sm tracking-wide uppercase font-sans">
                      BADAN KEPENDUDUKAN DAN KELUARGA BERENCANA NASIONAL
                    </h1>
                    <h2 className="font-semibold text-xs tracking-wide uppercase font-sans mt-0.5">
                      PERWAKILAN BKKBN PROVINSI JAWA BARAT
                    </h2>
                    <h3 className="text-[10px] font-sans mt-0.5">
                      BALAI PENYULUHAN KELUARGA BERENCANA KECAMATAN SUKAMAJU
                    </h3>
                    <p className="text-[8px] font-sans text-slate-500 italic mt-1">
                      Jl. Raya Sukamaju No. 123, Kabupaten Sukabumi, Jawa Barat | Pos: 43351
                    </p>
                  </div>

                  {/* Document Title */}
                  <div className="text-center mb-6">
                    <h4 className="font-bold text-xs uppercase underline">
                      LAPORAN HASIL KELAYAKAN DAN PELAKSANAAN KEGIATAN PLKB
                    </h4>
                    <p className="text-[9px] mt-0.5 font-sans">
                      Nomor: 440/PLKB-SKM/{new Date(previewPdfReport.date).getFullYear()}/{previewPdfReport.id.slice(-4).toUpperCase()}
                    </p>
                  </div>

                  {/* Document Meta Table */}
                  <table className="w-full mb-6 border-collapse text-left font-sans text-[10px]">
                    <tbody>
                      <tr className="border-b border-slate-200">
                        <td className="py-1.5 font-semibold w-1/4">Petugas Pelaksana</td>
                        <td className="py-1.5 w-3/4">: Budi, S.Sos</td>
                      </tr>
                      <tr className="border-b border-slate-200">
                        <td className="py-1.5 font-semibold">Jabatan</td>
                        <td className="py-1.5">: Penyuluh KB (PLKB) Kec. Sukamaju</td>
                      </tr>
                      <tr className="border-b border-slate-200">
                        <td className="py-1.5 font-semibold">Nama Kegiatan</td>
                        <td className="py-1.5">: {previewPdfReport.title}</td>
                      </tr>
                      <tr className="border-b border-slate-200">
                        <td className="py-1.5 font-semibold">Tanggal Pelaksanaan</td>
                        <td className="py-1.5">
                          : {new Date(previewPdfReport.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </td>
                      </tr>
                      <tr className="border-b border-slate-200">
                        <td className="py-1.5 font-semibold">Tempat Pelaksanaan</td>
                        <td className="py-1.5">: {previewPdfReport.location}</td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Document Content Block */}
                  <div className="mb-6">
                    <h5 className="font-bold text-[11px] uppercase mb-2 font-sans">I. Deskripsi dan Hasil Pelaksanaan Kegiatan</h5>
                    <p className="text-[10px] text-justify indent-8 font-serif leading-relaxed whitespace-pre-line text-slate-800">
                      {previewPdfReport.description}
                    </p>
                  </div>

                  {/* Documentation Photos Block inside PDF */}
                  {previewPdfReport.images && previewPdfReport.images.length > 0 && (
                    <div className="mb-8">
                      <h5 className="font-bold text-[11px] uppercase mb-3 font-sans">II. Lampiran Foto Dokumentasi Kegiatan</h5>
                      <div className="grid grid-cols-2 gap-4">
                        {previewPdfReport.images.slice(0, 2).map((img, index) => (
                          <div key={index} className="flex flex-col items-center">
                            <div className="w-full h-32 border border-slate-300 rounded overflow-hidden">
                              <img src={img} alt={`Lampiran ${index+1}`} className="w-full h-full object-cover" />
                            </div>
                            <span className="text-[8px] mt-1 italic text-slate-500 font-sans">Gambar {index+1}: Dokumentasi Lapangan PLKB</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Signature Blocks */}
                <div className="flex justify-between items-end pt-8 font-sans text-[10px]">
                  <div className="text-center w-1/3">
                    <p className="mb-14">Mengetahui,<br /><span className="font-semibold">Koordinator Lapangan PLKB</span></p>
                    <p className="font-bold underline uppercase">DRA. SRI WAHYUNI</p>
                    <p className="text-[8px] text-slate-500">NIP. 19680324 199403 2 001</p>
                  </div>
                  <div className="text-center w-1/3">
                    <p className="text-[9px] mb-1">Sukamaju, {new Date(previewPdfReport.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    <p className="mb-14"><span className="font-semibold">Penyuluh KB Lapangan</span></p>
                    <p className="font-bold underline uppercase">BUDI, S.SOS</p>
                    <p className="text-[8px] text-slate-500">NIP. 19850412 201001 1 002</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
