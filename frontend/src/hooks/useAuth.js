import { useMutation } from "@tanstack/react-query";
import { loginApi, registerApi } from "@/api/authApi";
import { useAuthStore } from "@/store/useAuthStore";

export function getApiErrorMessage(error, fallback) {
  return (
    error?.response?.data?.errors?.[0]?.message ||
    error?.response?.data?.message ||
    error?.message ||
    fallback
  );
}

export const useLogin = () => {
  const loginStore = useAuthStore((state) => state.login);
  return useMutation({
    mutationFn: loginApi,
    onSuccess: ({ user, token }) => {
      loginStore(user, token);
    },
    onError: (error) => {
      console.error("Login error:", error.response?.data || error.message);
    },
  });
};

export const useRegister = () => {
  const loginStore = useAuthStore((state) => state.login);
  return useMutation({
    mutationFn: registerApi,
    onSuccess: ({ user, token }) => {
      loginStore(user, token);
    },
    onError: (error) => {
      console.error("Register error:", error.response?.data || error.message);
    },
  });
};