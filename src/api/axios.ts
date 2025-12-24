// src/api/axios.ts
import axios from "axios";
import { useAuthStore } from "@/stores/auth";

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// 1. 요청 인터셉터 (Request Interceptor)
// : 모든 요청 헤더에 Access Token을 자동으로 담습니다.
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 2. 응답 인터셉터 (Response Interceptor)
// : 401 에러(토큰 만료)가 발생하면 토큰 재발급을 시도합니다.
instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // 401 에러이고, 아직 재시도를 안 했으며, URL이 로그인 관련이 아닐 때
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; // 무한 루프 방지

      try {
        const refreshToken = localStorage.getItem("refreshToken");

        // 리프레시 토큰도 없으면 로그아웃
        if (!refreshToken) {
          throw new Error("No refresh token");
        }

        // 토큰 재발급 요청 (인스턴스 대신 axios 직접 사용 - 인터셉터 중복 방지)
        // 주의: Django URL 규칙에 따라 끝에 슬래시(/)를 붙였습니다.
        const { data } = await axios.post(
          `${import.meta.env.VITE_API_BASE_URL}/auth/token/refresh/`,
          { refresh: refreshToken }
        );

        // 새 토큰 저장 (Store 및 LocalStorage 업데이트)
        const authStore = useAuthStore();
        authStore.updateAccessToken(data.access);

        // 실패했던 원래 요청의 헤더를 새 토큰으로 교체하고 재요청
        originalRequest.headers.Authorization = `Bearer ${data.access}`;
        return instance(originalRequest);
      } catch (refreshError) {
        // 재발급 실패 시 (리프레시 토큰 만료 등) -> 강제 로그아웃
        console.error("토큰 재발급 실패, 로그아웃합니다.");
        const authStore = useAuthStore();
        authStore.logout();
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export default instance;
