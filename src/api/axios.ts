// src/api/axios.ts
import axios from "axios";

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // 환경 변수에서 주소 로드
  headers: {
    "Content-Type": "application/json",
  },
});

export default instance;
