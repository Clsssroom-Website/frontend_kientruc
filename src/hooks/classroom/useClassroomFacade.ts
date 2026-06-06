import { useEffect, useState } from "react";
import { useClassroomsData } from "./useClassroomsData";
import { useClassroomFilters } from "./useClassroomFilters";
import { classroomService } from "../../services/classroomService";
import toast from "react-hot-toast";

export function useClassroomFacade() {
  const { classes, loading, fetchClasses, deleteClass } = useClassroomsData();
  const { searchQuery, setSearchQuery, statusFilter, setStatusFilter, filteredClasses } = useClassroomFilters(classes);
  const [isUpdateLoading, setIsUpdateLoading] = useState(false);

  // Auto fetch with simple debounce based on searchQuery
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchClasses(searchQuery);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, fetchClasses]);

  const toggleClassStatus = async (classId: string, currentStatus: string) => {
    const isCurrentlyActive = currentStatus === "ACTIVE";
    const nextStatus = isCurrentlyActive ? "ENDED" : "ACTIVE";
    setIsUpdateLoading(true);
    
    try {
      const res = await classroomService.updateClass(classId, { status: nextStatus });
      if (res && res.success) {
        toast.success(isCurrentlyActive ? "Đóng lớp học thành công!" : "Mở lại lớp học thành công!");
        await fetchClasses(searchQuery);
        return true;
      } else {
        toast.error(res?.message || "Không thể thay đổi trạng thái lớp học.");
        return false;
      }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.error(err?.response?.data?.message || err.message || "Lỗi kết nối.");
      return false;
    } finally {
      setIsUpdateLoading(false);
    }
  };

  const removeClass = async (classId: string) => {
    setIsUpdateLoading(true);
    try {
      await deleteClass(classId);
      toast.success("Xóa lớp học thành công!");
      return true;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.error(err?.response?.data?.message || err.message || "Không thể xóa lớp học.");
      return false;
    } finally {
      setIsUpdateLoading(false);
    }
  };

  

  return {
    // Data
    classes: filteredClasses,
    loading,
    isUpdateLoading,
    
    // Filters
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    
    // Actions
    fetchClasses,
    toggleClassStatus,
    removeClass,
  };
}
