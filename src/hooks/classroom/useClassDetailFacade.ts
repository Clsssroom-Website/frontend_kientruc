/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, useCallback } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { classroomService } from "../../services/classroomService";
import type { Classroom } from "../../types/classroom";
import toast from "react-hot-toast";

export function useClassDetailFacade(defaultTab = "stream") {
  const { classId } = useParams<{ classId: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const [classroom, setClassroom] = useState<Classroom | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Khởi tạo activeTab từ location.state HOẶC defaultTab
  const [activeTab, setActiveTab] = useState(() => {
    return (location.state as any)?.activeTab || defaultTab;
  });

  // Theo dõi cập nhật state từ react-router (Dùng cho cả Student & Teacher)
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (location.state && (location.state as any).activeTab) {
      // eslint-disable-next-line react-hooks/set-state-in-effect, @typescript-eslint/no-explicit-any
      setActiveTab((location.state as any).activeTab);
      // Xoá state để không bị trigger lại khi refresh
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate]);

  const fetchClassroom = useCallback(async () => {
    if (!classId) return;
    setIsLoading(true);
    setError(null);
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data: any = await classroomService.getClassDetail(classId);
      if (data.success) {
        setClassroom(data.data);
      } else {
        setError(data.message || "Failed to load classroom details");
      }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error("Failed to fetch classroom:", err);
      setError(err?.response?.data?.message || err.message || "Lỗi tải lớp học");
      toast.error("Không thể tải thông tin lớp học.");
    } finally {
      setIsLoading(false);
    }
  }, [classId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchClassroom();
  }, [fetchClassroom]);

  return {
    classId,
    classroom,
    isLoading,
    error,
    isEnded: classroom?.status === "ENDED",
    activeTab,
    setActiveTab,
    fetchClassroom,
    // Trả về data mở rộng nếu cần thiết
    initialAssignmentId: (location.state as any)?.assignmentId
  };
}