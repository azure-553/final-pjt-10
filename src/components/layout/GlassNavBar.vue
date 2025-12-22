<script setup lang="ts">
import { Sparkles, Palette, User } from "lucide-vue-next";

// Emits 정의 (부모 컴포넌트가 이벤트를 받을 수 있도록 설정)
const emit = defineEmits<{
  (e: "profileClick"): void;
  (e: "designSystemClick"): void;
}>();

// Props 정의 (선택적으로 버튼을 숨기거나 할 때 사용 가능, 현재는 기본값)
defineProps<{
  showDesignSystem?: boolean;
  showProfile?: boolean;
}>();
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-8 animate-in slide-in-from-top-5 fade-in duration-700"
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
        class="flex items-center gap-2 select-none cursor-pointer"
        @click="$router.push('/')"
      >
        <div
          class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20"
        >
          <Sparkles class="w-6 h-6 text-white" />
        </div>
        <h1 class="text-2xl font-bold text-white tracking-tight">
          Th<span class="text-cyan-400">Read</span>
        </h1>
      </div>

      <div class="flex items-center gap-3">
        <!-- <button
          @click="emit('designSystemClick')"
          class="flex items-center gap-2 px-4 py-2 rounded-xl transition-all hover:scale-105 active:scale-95 group"
          style="
            background: rgba(99, 102, 241, 0.1);
            border: 1px solid rgba(99, 102, 241, 0.3);
          "
        >
          <Palette
            class="w-4 h-4 text-indigo-400 group-hover:text-indigo-300"
          />
          <span
            class="text-sm text-indigo-300 font-medium tracking-tight group-hover:text-white transition-colors"
            >Design System</span
          >
        </button> -->

        <button
          @click="emit('profileClick')"
          class="relative w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-medium hover:scale-110 active:scale-95 transition-all shadow-md"
        >
          <span>A</span>
          <div
            class="absolute inset-0 rounded-full bg-white opacity-0 hover:opacity-20 transition-opacity"
          ></div>
        </button>
      </div>
    </div>
  </nav>
</template>
