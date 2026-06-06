import { useState, useEffect, useCallback, useRef } from "react";
import { assignmentService } from "../../services/assignmentService";
import type { Assignment } from "../../types/assignment";

type Role = "teacher" | "student";

export function useAssignmentsFacade(classId: string, role: Role, initialAssignmentId?: string) {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // States specific to Student (viewing single assignment)
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  
  // States specific to Teacher (creating/editing form)
  const [formTarget, setFormTarget] = useState<Assignment | null | undefined>(null);

  const initialId = useRef(initialAssignmentId);

  const fetchAssignments = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data: any = await assignmentService.getAssignments(classId, role);
      if (data?.success) {
        setAssignments(data.data);
        
        // Auto-select for student if initialAssignmentId is provided
        if (role === 'student' && initialId.current) {
          const found = data.data.find((a: Assignment) => a.assignmentId === initialId.current);
          if (found) setSelectedAssignment(found);
        }
      } else {
        setError(data?.message || "Không thể tải danh sách bài tập.");
      }
    } catch (err: any) {
      setError(err.message || "Lỗi kết nối.");
    } finally {
      setLoading(false);
    }
  }, [classId, role]);

  useEffect(() => {
    fetchAssignments();
  }, [fetchAssignments]);

  // Teacher actions
  const handleTeacherSaved = useCallback((saved: Assignment) => {
    setAssignments((prev) => {
      const exists = prev.find((a) => a.assignmentId === saved.assignmentId);
      if (exists) {
        return prev.map((a) =>
          a.assignmentId === saved.assignmentId
            ? { ...saved, totalSubmissions: saved.totalSubmissions ?? a.totalSubmissions }
            : a
        );
      }
      return [saved, ...prev];
    });
    setFormTarget(null);
  }, []);

  const handleTeacherDeleted = useCallback((id: string) => {
    setAssignments((prev) => prev.filter((a) => a.assignmentId !== id));
  }, []);

  return {
    assignments,
    loading,
    error,
    
    // Student specific
    selectedAssignment,
    setSelectedAssignment,
    
    // Teacher specific
    formTarget,
    setFormTarget,
    handleTeacherSaved,
    handleTeacherDeleted,
  };
}