<script setup lang="ts">
import { useRouter } from "vue-router";
import { Sparkles } from "lucide-vue-next";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const authStore = useAuthStore();

// 로고 클릭 시 홈으로 이동
const handleLogoClick = () => {
  router.push("/");
};

// 로그인 버튼 클릭 ('시작하기')
const handleLoginClick = () => {
  router.push("/auth");
};

// 프로필 클릭 (마이페이지)
const handleProfileClick = () => {
  router.push("/mypage");
};
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4 animate-in fade-in slide-in-from-top-4 duration-700"
  >
    <div
      class="max-w-7xl mx-auto flex items-center justify-between rounded-2xl px-6 py-3 transition-all"
      style="
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(15px);
        border: 1px solid rgba(255, 255, 255, 0.1);
      "
    >
      <div
        @click="handleLogoClick"
        class="flex items-center gap-2 cursor-pointer group"
      >
        <div
          class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform"
        >
          <Sparkles class="w-6 h-6 text-white" />
        </div>
        <h1
          class="text-2xl text-white tracking-tight font-bold"
          style="letter-spacing: -0.02em"
        >
          Th<span class="text-cyan-400">Read</span>
        </h1>
      </div>

      <div class="flex items-center gap-3">
        <template v-if="authStore.isAuthenticated">
          <div
            @click="handleProfileClick"
            class="relative cursor-pointer group transition-transform hover:scale-110 active:scale-95"
          >
            <div
              class="absolute inset-0 rounded-full"
              style="
                background: transparent;
                box-shadow: 0 0 15px rgba(6, 182, 212, 0.6),
                  0 0 25px rgba(6, 182, 212, 0.3);
                padding: 2px;
              "
            ></div>

            <div
              class="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white relative font-bold shadow-inner"
            >
              {{ authStore.user?.username?.[0] || "U" }}
            </div>
          </div>
        </template>

        <template v-else>
          <button
            @click="handleLoginClick"
            class="px-6 py-2.5 rounded-xl text-white transition-all transform hover:scale-105 active:scale-95 font-medium tracking-tight"
            style="
              background: linear-gradient(135deg, #6366f1, #06b6d4);
              letter-spacing: -0.02em;
              box-shadow: 0 0 20px rgba(6, 182, 212, 0.3);
            "
          >
            시작하기
          </button>
        </template>
      </div>
    </div>
  </nav>
</template>
