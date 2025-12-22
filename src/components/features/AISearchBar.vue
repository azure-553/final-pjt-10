<script setup lang="ts">
import { ref } from "vue";
import { Search, Sparkles } from "lucide-vue-next";

// 부모 컴포넌트로 검색 이벤트를 전달합니다.
const emit = defineEmits<{
  (e: "search", query: string): void;
}>();

const searchQuery = ref("");
const isFocused = ref(false);

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    // 검색어 앞뒤 공백 제거 후 전달
    emit("search", searchQuery.value.trim());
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
      class="relative rounded-2xl p-[1px] mb-4 transition-all duration-300"
      :style="{
        background: isFocused
          ? 'linear-gradient(135deg, #22D3EE, #818CF8)' // Cyan to Indigo
          : 'linear-gradient(135deg, rgba(34, 211, 238, 0.3), rgba(129, 140, 248, 0.3))',
        boxShadow: isFocused
          ? '0 0 20px rgba(34, 211, 238, 0.3), 0 0 40px rgba(99, 102, 241, 0.2)'
          : 'none',
      }"
    >
      <div
        class="relative rounded-2xl px-6 py-4 flex items-center gap-4 bg-[#0F172A]/90 backdrop-blur-xl"
      >
        <Sparkles
          class="w-5 h-5 transition-colors duration-300"
          :class="isFocused ? 'text-cyan-400' : 'text-slate-500'"
        />

        <input
          type="text"
          v-model="searchQuery"
          @keydown="handleKeyPress"
          @focus="isFocused = true"
          @blur="isFocused = false"
          placeholder="지금 당신의 마음을 흔드는 문장은 무엇인가요?"
          class="flex-1 bg-transparent text-white placeholder:text-slate-500 outline-none tracking-tight text-lg"
        />

        <button
          @click="handleSearch"
          class="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group"
          :class="
            isFocused
              ? 'bg-gradient-to-br from-cyan-500 to-indigo-600 shadow-lg shadow-cyan-500/25'
              : 'bg-slate-800'
          "
        >
          <Search
            class="w-5 h-5 text-white transition-transform group-hover:scale-110"
          />
        </button>
      </div>
    </div>

    <p class="text-center text-slate-400 text-sm tracking-tight animate-pulse">
      AI가 도서 데이터를 분석하여 당신에게 필요한 구절과 통찰을 찾아줍니다.
    </p>
  </div>
</template>
