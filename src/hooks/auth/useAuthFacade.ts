import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../../services/auth.service";
import useAuthStore from "../../store/useAuthStore";
import { validateLogin, validateRegister } from "../../utils/validation";
import type { Role } from "../../types/auth.types";

export function useAuthFacade() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const performLogin = async (form: any) => {
    setError(null);
    setSuccess(null);

    const validationError = validateLogin(form);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const response: any = await authService.login(form.email.trim(), form.password);

      const token = response?.data?.accessToken;
      const user = response?.data?.user;

      if (!token || !user) {
        setError("Không nhận được dữ liệu hợp lệ. Vui lòng thử lại.");
        setLoading(false);
        return;
      }

      useAuthStore.getState().setAuth(user, token);
      setSuccess("Đăng nhập thành công! Đang chuyển hướng...");
      
      setTimeout(() => {
        const redirectTo = user.role === "teacher" ? "/teacher/dashboard" : "/student/dashboard";
        navigate(redirectTo, { replace: true });
      }, 1200);
    } catch (err: any) {
      setError(err.message ?? "Lỗi lạ xảy ra!");
    } finally {
      setLoading(false);
    }
  };

  const performRegister = async (form: any, role: Role) => {
    setError(null);
    setSuccess(null);

    const validationError = validateRegister({ ...form, role });
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      await authService.register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        role: role,
      });

      setSuccess("Đăng ký thành công! Đang chuyển hướng đến đăng nhập...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err: any) {
      setError(err.message ?? "Lỗi lạ xảy ra!");
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    success,
    performLogin,
    performRegister,
    setError,
    setSuccess
  };
}