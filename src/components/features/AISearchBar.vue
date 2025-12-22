<script setup lang="ts">
import { ref } from "vue";
import { Search, Sparkles } from "lucide-vue-next";

// 1. 상태 관리 (React의 useState -> ref)
const isFocused = ref(false);
const searchQuery = ref("");

// 2. 이벤트 정의 (React의 window.dispatchEvent -> defineEmits)
// 부모 컴포넌트(HomeView)에서 @search="handleSearch" 형태로 사용할 수 있습니다.
const emit = defineEmits<{
  (e: "search", query: string): void;
}>();

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    emit("search", searchQuery.value);

    // (선택사항) 만약 React 코드처럼 전역 이벤트가 꼭 필요하다면 아래 주석을 해제하세요.
    // window.dispatchEvent(new CustomEvent('aiSearch', { detail: searchQuery.value }));
  }
};

const handleKeyPress = (e: KeyboardEvent) => {
  if (e.key === "Enter") {
    handleSearch();
  }
};
</script>

<template>
  <div
    class="w-full max-w-3xl mx-auto mb-16 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200"
  >
    <div
      class="relative rounded-2xl p-[2px] mb-4 transition-all duration-300"
      :style="{
        background: isFocused
          ? 'linear-gradient(135deg, #06B6D4, #6366F1)'
          : '#06B6D4',
        boxShadow: isFocused
          ? '0 0 30px rgba(6, 182, 212, 0.5), 0 0 60px rgba(6, 182, 212, 0.3)'
          : '0 0 20px rgba(6, 182, 212, 0.3)',
      }"
    >
      <div
        class="rounded-2xl px-6 py-4 flex items-center gap-4"
        style="background: rgba(15, 23, 42, 0.9); backdrop-filter: blur(10px)"
      >
        <Sparkles class="w-5 h-5 text-cyan-400" />

        <input
          type="text"
          v-model="searchQuery"
          @keydown="handleKeyPress"
          @focus="isFocused = true"
          @blur="isFocused = false"
          placeholder="지금 당신의 마음을 흔드는 문장은 무엇인가요?"
          class="flex-1 bg-transparent text-white placeholder:text-slate-400 outline-none tracking-tight"
        />

        <button
          @click="handleSearch"
          class="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
        >
          <Search class="w-5 h-5 text-white" />
        </button>
      </div>
    </div>

    <p class="text-center text-slate-400 tracking-tight">
      AI가 도서 데이터를 분석하여 당신에게 필요한 구절과 통찰을 찾아줍니다.
    </p>
  </div>
</template>
