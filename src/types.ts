export interface ActivityReport {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  images: string[];
  status: 'Selesai' | 'Tertunda' | 'Draft';
  activityId?: string; // Links to a schedule item if applicable
}

export interface ScheduleItem {
  id: string;
  title: string;
  time: string;
  date: string; // YYYY-MM-DD
  location: string;
  targetName?: string;
  targetGroup?: string;
  status: 'Selesai' | 'Belum' | 'Menunggu';
  reportId?: string; // Links to the report if completed
}

export interface UserProfile {
  name: string;
  role: string;
  nip: string;
  wilayahTugas: string;
  avatar: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  isNew: boolean;
}
