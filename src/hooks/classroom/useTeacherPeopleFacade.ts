import { useEffect, useState, useCallback } from "react";
import { classroomService } from "../../services/classroomService";
import toast from "react-hot-toast";
import type { Student } from "../../types/student";


export function useTeacherPeopleFacade(classId: string) {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // States for ConfirmModal
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<{ id: string; name: string } | null>(null);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data: any = await classroomService.getStudents(classId);
      if (data && data.success) {
        setStudents(data.data);
      } else {
        setError(data?.message || "Không thể tải danh sách học sinh.");
      }
    } catch (err: any) {
      setError(err.message || "Lỗi kết nối. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  }, [classId]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const triggerRemoveStudent = (studentId: string, studentName: string) => {
    setSelectedStudent({ id: studentId, name: studentName });
    setConfirmOpen(true);
  };

  const executeRemoveStudent = async () => {
    if (!selectedStudent) return;
    setConfirmOpen(false);
    
    try {
      const data: any = await classroomService.removeStudent(classId, selectedStudent.id);
      if (data && data.success) {
        setStudents(prev => prev.filter(s => s.student.userId !== selectedStudent.id));
        toast.success("Đã xóa học sinh khỏi lớp thành công.");
      } else {
        toast.error(data?.message || "Không thể xóa học sinh này.");
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err?.response?.data?.message || err.message || "Lỗi kết nối. Vui lòng thử lại.");
    } finally {
      setSelectedStudent(null);
    }
  };

  return {
    students,
    loading,
    error,
    confirmOpen,
    setConfirmOpen,
    selectedStudent,
    setSelectedStudent,
    triggerRemoveStudent,
    executeRemoveStudent,
  };
}