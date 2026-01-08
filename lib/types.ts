export type Role = "admin" | "teacher" | "student";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department?: string;
  batch?: string;
  avatar?: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  department: string;
  phone?: string;
  avatar?: string;
  avgRating: number;
  totalRatings: number;
  status: "Active" | "On Leave" | "Inactive";
  qualifications: string[];
  courses: string[];
  attendance: number;
  joinedDate: string;
}

export interface Rating {
  id: string;
  teacherId: string;
  studentId: string;
  studentName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface RatingTrend {
  month: string;
  rating: number;
}

export interface DepartmentStats {
  department: string;
  avgRating: number;
  teacherCount: number;
  studentCount: number;
}

export interface AttendanceRecord {
  date: string;
  status: "Present" | "Absent" | "Late";
}

