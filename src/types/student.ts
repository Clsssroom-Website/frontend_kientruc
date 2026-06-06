
export interface Student {
  enrollmentId: string;
  joinTime: string;
  status: string;
  student: {
    userId: string;
    name: string;
    email: string;
    role: string;
  };
}