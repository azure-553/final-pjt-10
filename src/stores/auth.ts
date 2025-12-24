import { defineStore } from "pinia";
import axios from "@/api/axios";
import { ref } from "vue";
import router from "@/router";

interface SignupRequest {
  username: string;
  email: string;
  password1: string;
  password2: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

interface User {
  id: number;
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
  // State
  const user = ref<User | null>(
    localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user")!)
      : null
  );
  const accessToken = ref<string | null>(localStorage.getItem("accessToken"));
  const isAuthenticated = ref(!!localStorage.getItem("accessToken"));

  const fetchCurrentUser = async () => {
    try {
      const { data } = await axios.get<User>("/users/me");

      user.value = data;
      localStorage.setItem("user", JSON.stringify(data));

      return data;
    } catch (error) {
      console.error("내 정보 조회 실패:", error);
    }
  };

  const login = async (payload: LoginRequest) => {
    try {
      // POST /auth/login/
      const { data } = await axios.post<AuthResponse>("/auth/login/", payload);

      // 상태 업데이트
      accessToken.value = data.access;
      user.value = data.user;
      isAuthenticated.value = true;

      localStorage.setItem("accessToken", data.access);
      localStorage.setItem("refreshToken", data.refresh);
      localStorage.setItem("user", JSON.stringify(data.user));

      return true;
    } catch (error: any) {
      throw error.response?.data || "로그인 실패";
    }
  };

  const updateAccessToken = (newAccess: string) => {
    accessToken.value = newAccess;
    localStorage.setItem("accessToken", newAccess);
  };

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

  const logout = async () => {
    try {
      // 1. 서버에 로그아웃 요청 (Refresh Token 무효화 시도)
      // 토큰은 Axios 인터셉터가 헤더에 자동으로 넣어줍니다.
      await axios.post("/auth/logout/");

      console.log("서버 로그아웃 성공");
    } catch (error) {
      // 서버 로그아웃이 실패하더라도(네트워크 오류, 토큰 만료 등)
      // 클라이언트에서는 무조건 로그아웃 처리를 진행해야 합니다.
      console.error(
        "서버 로그아웃 실패(그래도 클라이언트 로그아웃 진행):",
        error
      );
    } finally {
      // 2. 클라이언트 상태 초기화 (무조건 실행)
      user.value = null;
      accessToken.value = null;
      isAuthenticated.value = false;

      // 3. 로컬 스토리지 삭제
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");

      // 4. 로그인 페이지로 이동
      router.push("/");
    }
  };

  return {
    user,
    accessToken,
    isAuthenticated,
    signup,
    logout,
    login,
    updateAccessToken,
    fetchCurrentUser,
  };
});
