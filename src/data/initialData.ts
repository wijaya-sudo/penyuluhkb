import { ActivityReport, ScheduleItem, UserProfile, AppNotification } from '../types';

export const initialUserProfile: UserProfile = {
  name: 'Budi, S.Sos',
  role: 'Penyuluh KB Kecamatan Sukamaju',
  nip: 'NIP. 19850412 201001 1 002',
  wilayahTugas: 'Kecamatan Sukamaju',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoV1QHc9oLug_vOLEnSsts0KGibbJwGKhFtpwpX6wMMyLDIWaakMk9svBfbFNdFW0t6yxvWopmG-QUtU_vV0dSxaXczGIGXIEQgIZoC0Kfd9VeG_SiK2Mc7hnB1KR7moPOT_rqsAXFgY6OTSOGQBUBx7I1shTW_peFhxvDPqAFKe_BE335yr5kcnlArwVLZVc6zVMw4XdSF64OY0K5ABm-XUDLhQK3RVPbnCN2oo38dKzqVbnt1kn6gl_JaWy1m_yZdddd6vSYLYyt',
};

export const initialReports: ActivityReport[] = [
  {
    id: 'rep-1',
    title: 'Penyuluhan Posyandu Melati',
    date: '2023-10-12',
    location: 'Desa Sukamaju, RT 02',
    description: 'Melaksanakan kegiatan penyuluhan stunting dan gizi buruk kepada para ibu balita di Posyandu Melati Desa Sukamaju. Dihadiri oleh 15 ibu dan balita. Memberikan edukasi tentang pemberian ASI eksklusif dan menu MPASI sehat.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCJAjTMMTLEdggrSF1kORodFMzbHjnM2ztfSZ2ipQM5AqX-xcAstWfWiYqopSphqsL8RG_6sDagTl0X0fnMdpVnANObJllaTCTZNgVJaozZ6Qf4Ax6MvsTqN51VC0j4T32tkcQjdeF7oDEVeEIXoueZALtLnCqthbrOhHQOpUvnrjD_SH27Aob3-e5Zq5gDh0CfKL1WqTJUY6i0el46WCq1vpY2GPxbVN162aRfG93N8STXkgE23BAc0DjNf53iSu2HcGKPP1lT_Sc2',
    ],
    status: 'Selesai',
  },
  {
    id: 'rep-2',
    title: 'Kunjungan Keluarga Pra-S',
    date: '2023-10-10',
    location: 'Kecamatan Timur',
    description: 'Melakukan kunjungan rumah (KIE Perorangan) ke keluarga pra-sejahtera untuk memantau penggunaan alat kontrasepsi dan memberikan konseling mengenai perencanaan keluarga berencana yang sehat.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBFrUGyrhXdPC4NxtgFn-2Awkf8CBOXHo03X0-PXlECSa4xinXvj7mtzjLyw4AaBoYL624LUKKvb5SqMHbrzsB8cPX56ofMfVh3WvSfOrbsLsUtKFPBfoTTxeCO-rf5A--X0SLahJ0Sekc30CetiW4dKbSDTtPtH1SaUfSxcL7YnK_0lDC9SuLb7sOu_Z7TCpHtMTHXBiziwhatf75t8XXjxBweHTZhTosObIzFI4ilsFovc2XyYScsbbJfiRr7Q5spqoh-OLw6612X',
    ],
    status: 'Selesai',
    activityId: 'sch-10-1',
  },
  {
    id: 'rep-3',
    title: 'Evaluasi Data Bulanan',
    date: '2023-10-05',
    location: 'Kantor BKKBN Pusat',
    description: 'Melakukan entry data laporan bulanan akseptor baru dan aktif tingkat Kecamatan Sukamaju ke sistem aplikasi pelaporan pusat. Semua data telah divalidasi dan dicocokkan dengan laporan lapangan.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDEGaEid4Wdu6TOgKTfZ0i1I0LvZ4ibFXjjRY5wmUSAeuyPW4kM8b0rWOQEramDvC-5ZBvxrsDuNbcK4rajlPnhx96jshTGxvyDdcCr4a210TRgojyd4mAg5yQDsaHrZ23H29U6tA5Ff9O-T93s7guHr0dCPybNn638O38QzU2bqpIdWhTMy0aI9tCCJ2x434hUqnHRc_qBPvka5DjsWAWX_CJau2-eeU1ASoiFoSf_XXPobUUFu8gvXX8qv-l1DrJ_wHS6o8_byrVn',
    ],
    status: 'Selesai',
  },
];

export const initialSchedule: ScheduleItem[] = [
  // 9 Oktober 2023
  {
    id: 'sch-9-1',
    title: 'Penyuluhan Posyandu Anggrek',
    time: '08:30 - 10:30 WIB',
    date: '2023-10-09',
    location: 'Desa Sukamaju, RT 03/RW 01',
    targetGroup: 'Posyandu Anggrek 2',
    status: 'Selesai',
  },
  {
    id: 'sch-9-2',
    title: 'Kunjungan Akseptor KB Baru',
    time: '11:00 - 12:30 WIB',
    date: '2023-10-09',
    location: 'Dusun Sukasari',
    targetName: 'Keluarga Ibu Susi',
    status: 'Selesai',
  },
  
  // 10 Oktober 2023 (Active Day in Screens)
  {
    id: 'sch-10-1',
    title: 'KIE Perorangan',
    time: '08:00 - 09:30 WIB',
    date: '2023-10-10',
    location: 'Desa Sukamaju, RT 01/RW 03',
    targetName: 'Keluarga Bapak Budi',
    status: 'Selesai',
    reportId: 'rep-2',
  },
  {
    id: 'sch-10-2',
    title: 'Penyuluhan Kelompok Bina Keluarga Balita',
    time: '10:00 - 12:00 WIB',
    date: '2023-10-10',
    location: 'Balai Desa Sukamaju',
    targetGroup: 'Kelompok BKB Mawar',
    status: 'Belum',
  },
  {
    id: 'sch-10-3',
    title: 'Rapat Koordinasi Kecamatan',
    time: '13:30 - 15:30 WIB',
    date: '2023-10-10',
    location: 'Kantor Kecamatan',
    status: 'Menunggu',
  },

  // 11 Oktober 2023
  {
    id: 'sch-11-1',
    title: 'Pendataan Keluarga Berisiko Stunting',
    time: '09:00 - 12:00 WIB',
    date: '2023-10-11',
    location: 'Desa Margahayu',
    status: 'Belum',
  },
  {
    id: 'sch-11-2',
    title: 'Kunjungan Ibu Hamil KEK',
    time: '13:00 - 14:30 WIB',
    date: '2023-10-11',
    location: 'Desa Margahayu, RT 05',
    targetName: 'Ibu Ratna',
    status: 'Belum',
  },

  // 12 Oktober 2023
  {
    id: 'sch-12-1',
    title: 'Penyuluhan KB Pasca Persalinan',
    time: '08:00 - 10:00 WIB',
    date: '2023-10-12',
    location: 'Puskesmas Sukamaju',
    targetGroup: 'Ibu bersalin',
    status: 'Selesai',
    reportId: 'rep-1',
  },
  {
    id: 'sch-12-2',
    title: 'Bimbingan Remaja Genre',
    time: '13:00 - 15:00 WIB',
    date: '2023-10-12',
    location: 'SMAN 1 Sukamaju',
    targetGroup: 'Siswa Kelas XI',
    status: 'Belum',
  },

  // 13 Oktober 2023
  {
    id: 'sch-13-1',
    title: 'Evaluasi Mingguan PLKB',
    time: '09:00 - 11:30 WIB',
    date: '2023-10-13',
    location: 'Balai Penyuluhan KB',
    status: 'Belum',
  },
];

export const initialNotifications: AppNotification[] = [
  {
    id: 'not-1',
    title: 'Laporan Kunjungan Rumah Disetujui',
    message: 'Laporan Kunjungan Rumah Keluarga Bapak Ahmad telah disetujui oleh Koordinator PLKB.',
    time: '2 jam yang lalu',
    isNew: true,
  },
  {
    id: 'not-2',
    title: 'Jadwal Posyandu Diperbarui',
    message: 'Jadwal Kegiatan di Posyandu Melati 1 dipindahkan ke hari Kamis, 14:30 WIB.',
    time: 'Kemarin, 14:30',
    isNew: true,
  },
  {
    id: 'not-3',
    title: 'Peringatan Laporan Tertunda',
    message: 'Anda memiliki 2 laporan yang tertunda dari minggu lalu. Silakan segera diselesaikan.',
    time: '3 hari yang lalu',
    isNew: false,
  },
];

// Presets for "photo documentation" so the user can easily select high-quality realistic images inside the app!
export const documentationPresets = [
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVjB-xpoJPE9RdWL01f78Zh0r6ai-QcUAR-knAdHPi2KZxmSpo0uDlqu7V9hQ4CTeebp3doQOd58OmqHJ-bwo3lEn595Snc7R7vGKW3CS-orGTTtRnqNv2akT1gtocTLl_MjNaoI1wNCTWNB4XdkdEWVTEiUexgxxv5X2Jp0COXFmQ9WkB5IBB3TNpmdc8Obzpuzt8ORgRMaCsNeDUt8YGvoqt38zgMtFourA7hhI4xN8uWVrpscaipGtlLz3X0xAMCSeGBiD1c_HF',
    label: 'Pertemuan Warga Desa',
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMWaNvRA-oI3DbRpW9k_1cvMQAFo2VgSKsmJ5aaM6Sx3fWlZhQ1VmTnSX8p7GRJ-_O-ujWCTy0XOwu-kB11nEC0Yh-VtE4tYK8W_kurNjPG84RLIuIbbbqfKmtTPV6hpaUeEInaRDZ5vpCPBWBUWlYEnzLMLz-BBP2aqp8LK3HzSFbCgBqVzpm5SV31peU1qhInry3GodSMrn01JTF-DFPOA6Hy7mP7MWj4Ql9A1NOTVzTCXz5iFx2nHOOtofNI7O5Hm1mTMUQQEPw',
    label: 'Presentasi Grafik Petugas',
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJAjTMMTLEdggrSF1kORodFMzbHjnM2ztfSZ2ipQM5AqX-xcAstWfWiYqopSphqsL8RG_6sDagTl0X0fnMdpVnANObJllaTCTZNgVJaozZ6Qf4Ax6MvsTqN51VC0j4T32tkcQjdeF7oDEVeEIXoueZALtLnCqthbrOhHQOpUvnrjD_SH27Aob3-e5Zq5gDh0CfKL1WqTJUY6i0el46WCq1vpY2GPxbVN162aRfG93N8STXkgE23BAc0DjNf53iSu2HcGKPP1lT_Sc2',
    label: 'Penyuluhan Lapangan',
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFrUGyrhXdPC4NxtgFn-2Awkf8CBOXHo03X0-PXlECSa4xinXvj7mtzjLyw4AaBoYL624LUKKvb5SqMHbrzsB8cPX56ofMfVh3WvSfOrbsLsUtKFPBfoTTxeCO-rf5A--X0SLahJ0Sekc30CetiW4dKbSDTtPtH1SaUfSxcL7YnK_0lDC9SuLb7sOu_Z7TCpHtMTHXBiziwhatf75t8XXjxBweHTZhTosObIzFI4ilsFovc2XyYScsbbJfiRr7Q5spqoh-OLw6612X',
    label: 'Konseling Pasangan',
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEGaEid4Wdu6TOgKTfZ0i1I0LvZ4ibFXjjRY5wmUSAeuyPW4kM8b0rWOQEramDvC-5ZBvxrsDuNbcK4rajlPnhx96jshTGxvyDdcCr4a210TRgojyd4mAg5yQDsaHrZ23H29U6tA5Ff9O-T93s7guHr0dCPybNn638O38QzU2bqpIdWhTMy0aI9tCCJ2x434hUqnHRc_qBPvka5DjsWAWX_CJau2-eeU1ASoiFoSf_XXPobUUFu8gvXX8qv-l1DrJ_wHS6o8_byrVn',
    label: 'Analisis Data PLKB',
  },
];
