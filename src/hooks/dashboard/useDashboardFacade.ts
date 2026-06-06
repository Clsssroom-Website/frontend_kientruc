import { useState, useEffect } from 'react';
import { dashboardService } from '../../services/dashboard.service';
import toast from 'react-hot-toast';
import type { TeacherDashboardData, StudentDashboardData } from '../../types/dashboard';

type Role = 'teacher' | 'student';

export function useDashboardFacade<T extends 'teacher' | 'student'>(role: T) {
  type DashboardData = T extends 'teacher' ? TeacherDashboardData : StudentDashboardData;
  
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        // Cast as any because the endpoints differ in return types
        const response: any = role === 'teacher' 
          ? await dashboardService.getDashboard(5) 
          : await dashboardService.getStudentDashboard();
          
        if (!isMounted) return;

        if (response.success) {
          setData(response.data);
        } else {
          const errMsg = response.message || 'Lỗi tải dữ liệu';
          setError(errMsg);
          if (role === 'teacher') toast.error(errMsg);
        }
      } catch (err: any) {
        if (!isMounted) return;
        const errMsg = err.message || 'Lỗi kết nối tới máy chủ';
        setError(errMsg);
        if (role === 'teacher') toast.error(errMsg);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchDashboard();

    return () => {
      isMounted = false;
    };
  }, [role]);

  return {
    data,
    loading,
    error,
  };
}