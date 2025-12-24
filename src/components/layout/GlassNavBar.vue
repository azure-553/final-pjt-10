<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { Sparkles, User, LogOut } from "lucide-vue-next";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const authStore = useAuthStore();

const showDropdown = ref(false);
const dropdownContainerRef = ref<HTMLElement | null>(null);

const handleLogoClick = () => {
  router.push("/");
};

const handleLoginClick = () => {
  router.push("/auth");
};

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value;
};

const handleMyPageClick = () => {
  showDropdown.value = false;
  router.push("/mypage");
};

const handleLogout = () => {
  showDropdown.value = false;
  authStore.logout();
  alert("로그아웃 되었습니다.");
  router.push("/");
};

// --- Click Outside Logic ---
const handleClickOutside = (event: MouseEvent) => {
  if (
    showDropdown.value &&
    dropdownContainerRef.value &&
    !dropdownContainerRef.value.contains(event.target as Node)
  ) {
    showDropdown.value = false;
  }
};

onMounted(() => {
  document.addEventListener("mousedown", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("mousedown", handleClickOutside);
});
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
          <div ref="dropdownContainerRef" class="relative">
            <div
              @click="toggleDropdown"
              class="relative cursor-pointer group transition-transform hover:scale-110 active:scale-95"
            >
              <div
                class="absolute inset-0 rounded-full transition-opacity duration-300"
                :class="
                  showDropdown
                    ? 'opacity-100'
                    : 'opacity-0 group-hover:opacity-100'
                "
                style="
                  background: transparent;
                  box-shadow: 0 0 15px rgba(6, 182, 212, 0.6),
                    0 0 25px rgba(6, 182, 212, 0.3);
                  padding: 2px;
                "
              ></div>

              <div
                class="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white relative font-bold shadow-inner select-none"
              >
                {{ authStore.user?.username?.[0] || "U" }}
              </div>
            </div>

            <Transition
              enter-active-class="transition ease-out duration-200"
              enter-from-class="opacity-0 translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition ease-in duration-150"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 translate-y-2"
            >
              <div
                v-if="showDropdown"
                class="absolute right-0 mt-3 w-64 rounded-2xl overflow-hidden shadow-2xl z-50"
                style="
                  background: rgba(15, 23, 42, 0.95);
                  backdrop-filter: blur(20px);
                  border: 1px solid rgba(255, 255, 255, 0.1);
                "
              >
                <div class="px-5 py-4 border-b border-slate-700/50">
                  <p class="text-white text-sm font-bold mb-1 tracking-tight">
                    {{ authStore.user?.username || "Guest" }}
                  </p>
                  <p class="text-slate-400 text-xs tracking-tight truncate">
                    {{ authStore.user?.email || "email@example.com" }}
                  </p>
                </div>

                <div class="py-2">
                  <button
                    @click="handleMyPageClick"
                    class="w-full px-4 py-3 text-left flex items-center gap-3 text-slate-200 hover:bg-white/5 transition-colors text-sm"
                  >
                    <User class="w-4 h-4" />
                    <span>마이페이지</span>
                  </button>

                  <button
                    @click="handleLogout"
                    class="w-full px-4 py-3 text-left flex items-center gap-3 transition-colors text-sm hover:bg-red-500/10 text-red-400"
                  >
                    <LogOut class="w-4 h-4" />
                    <span>로그아웃</span>
                  </button>
                </div>
              </div>
            </Transition>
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
