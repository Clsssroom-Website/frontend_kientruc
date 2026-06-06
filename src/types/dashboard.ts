export interface StudentDashboardStats {
  totalClasses: number;
  totalAssignments: number;
  submittedCount: number;
  pendingAssignments: number;
}

export interface StudentEnrolledClass {
  classId: string;
  className: string;
  teacherName: string;
  studentCount: number;
  assignmentCount: number;
  createdAt: string | null;
}

export interface StudentRecentGrade {
  submissionId: string;
  assignmentId: string;
  assignmentTitle: string;
  classId: string;
  className: string;
  score: number | null;
  comment: string | null;
  gradedAt: string | null;
}

export interface StudentUpcomingAssignment {
  assignmentId: string;
  title: string;
  classId: string;
  className: string;
  deadline: string;
  typeAssignment: string | null;
  status: string | null; // e.g., 'pending'
}

export interface StudentRecentActivity {
  id: string;
  type: string;
  message: string;
  createdAt: string;
  metadata?: any;
}

export interface StudentDashboardData {
  stats: StudentDashboardStats;
  classes: StudentEnrolledClass[];
  recentGrades: StudentRecentGrade[];
  upcomingAssignments: StudentUpcomingAssignment[];
  recentActivities: StudentRecentActivity[];
}


// --- Teacher Dashboard Types --- //
export interface TeacherDashboardStats {
  totalClasses: number;
  totalStudents: number;
  pendingGrades: number;
}

export interface TeacherClassSummary {
  classId: string;
  className: string;
  joinCode: string | null;
  status: string | null;
  studentCount: number;
  assignmentCount: number;
  createdAt: string | null;
}

export interface TeacherSubmissionToGrade {
  submissionId: string;
  assignmentId: string;
  assignmentTitle: string;
  assignmentType: string | null;
  classId: string;
  className: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  submittedAt: string | null;
}

export interface TeacherUpcomingAssignment {
  assignmentId: string;
  title: string;
  classId: string;
  className: string;
  deadline: string;
  typeAssignment: string | null;
  submittedCount: number;
  totalStudents: number;
}

export interface TeacherRecentActivity {
  id: string;
  type: string;
  message: string;
  createdAt: string;
  metadata?: any;
}

export interface TeacherDashboardData {
  stats: TeacherDashboardStats;
  classes: TeacherClassSummary[];
  pendingSubmissions: TeacherSubmissionToGrade[];
  upcomingAssignments: TeacherUpcomingAssignment[];
  recentActivities: TeacherRecentActivity[];
}
