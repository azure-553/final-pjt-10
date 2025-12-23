import { defineStore } from "pinia";
import axios from "@/api/axios";
import { ref } from "vue";

interface SignupRequest {
  username: string;
  email: string;
  password1: string;
  password2: string;
}

interface User {
  pk: number;
  username: string;
  email: string;
  first_name?: string;
  last_name?: string;
}

interface AuthResponse {
  access: string;
  refresh: string;
  user: User;
}

export const useAuthStore = defineStore("auth", () => {
  const user = ref<User | null>(null);
  const accessToken = ref<string | null>(localStorage.getItem("accessToken"));
  const isAuthenticated = ref(!!localStorage.getItem("accessToken"));

  const signup = async (payload: SignupRequest) => {
    try {
      const { data } = await axios.post<AuthResponse>(
        "/auth/registration/",
        payload
      );

      accessToken.value = data.access;
      user.value = data.user;
      isAuthenticated.value = true;

      localStorage.setItem("accessToken", data.access);
      localStorage.setItem("refreshToken", data.refresh);

      return true;
    } catch (error: any) {
      console.error("회원가입 실패:", error.response?.data || error.message);
      throw error.response?.data || "회원가입 중 오류가 발생했습니다.";
    }
  };

  const logout = () => {
    user.value = null;
    accessToken.value = null;
    isAuthenticated.value = false;
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  };

  return {
    user,
    accessToken,
    isAuthenticated,
    signup,
    logout,
  };
});
