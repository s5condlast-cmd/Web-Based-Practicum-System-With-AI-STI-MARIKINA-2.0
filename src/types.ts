export type Role = 'admin' | 'adviser' | 'student';

export interface User {
  id: string;
  username: string;
  name: string;
  role: Role;
  email: string;
  department?: string;
  studentId?: string;
  course?: string;
  adviserId?: string;
}

export interface Document {
  id: string;
  type: 'MOA' | 'DTR' | 'Journal' | 'Evaluation';
  studentId: string;
  studentName: string;
  submittedAt: string;
  status: 'Pending' | 'Approved' | 'Returned' | 'Under Review';
  fileUrl?: string;
  comment?: string;
  weeks?: number;
  hours?: number;
}

export interface LogEntry {
  id: string;
  message: string;
  timestamp: string;
  type: 'security' | 'system' | 'action';
}

export interface RoadmapStep {
  label: string;
  status: 'Completed' | 'In Progress' | 'Pending' | 'Upcoming' | 'Active';
  icon: string;
  isCompleted: boolean;
  isActive: boolean;
}
