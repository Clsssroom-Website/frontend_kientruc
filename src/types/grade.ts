export interface Grade {
  gradeId: string;
  assignmentId: string;
  score: number | null;
  comment: string | null;
  gradedAt: string;
  Assignments: {
    title: string;
    deadline: string;
  };
}

export type GradeStatus = "graded" | "absent" | "pending" | "not_started";

export interface StudentGradeDetail {
  assignmentId: string;
  title: string;
  score: number | null;
  comment: string | null;
  gradedAt: string | null;
  status: GradeStatus;
}

export interface StudentGradeSummary {
  studentId: string;
  name: string;
  email: string;
  grades: StudentGradeDetail[];
  averageScore: number | null;
}
