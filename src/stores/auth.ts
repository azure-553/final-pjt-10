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
    localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null
  );
  const accessToken = ref<string | null>(localStorage.getItem('accessToken'));
  // 리프레시 토큰은 보안상 메모리(변수)보다는 로컬스토리지나 쿠키에 둡니다. 
  // 여기서는 로직 통일성을 위해 로컬스토리지 기준으로 동작합니다.
  
  const isAuthenticated = ref(!!localStorage.getItem('accessToken'));

  const fetchCurrentUser = async () => {
    try {
      // GET /users/me
      const { data } = await axios.get<User>('/users/me');
      
      user.value = data;
      localStorage.setItem('user', JSON.stringify(data));
      
      return data;
    } catch (error) {
      console.error('내 정보 조회 실패:', error);
    }
  };

  const login = async (payload: LoginRequest) => {
    try {
      // POST /auth/login/
      const { data } = await axios.post<AuthResponse>('/auth/login/', payload);
      
      console.log('로그인 성공:', data);
      
      // 상태 업데이트
      accessToken.value = data.access;
      user.value = data.user;
      isAuthenticated.value = true;

      // 영구 저장 (새로고침 대비)
      localStorage.setItem('accessToken', data.access);
      localStorage.setItem('refreshToken', data.refresh);
      localStorage.setItem('user', JSON.stringify(data.user));

      return true;
    } catch (error: any) {
      throw error.response?.data || '로그인 실패';
    }
  };

  // 2. 토큰 갱신 (Axios 인터셉터에서 호출)
  const updateAccessToken = (newAccess: string) => {
    accessToken.value = newAccess;
    localStorage.setItem('accessToken', newAccess);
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

  // 3. 로그아웃
  const logout = () => {
    user.value = null;
    accessToken.value = null;
    isAuthenticated.value = false;
    
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    
    router.push('/auth');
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
