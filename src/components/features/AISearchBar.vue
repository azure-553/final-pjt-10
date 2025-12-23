<script setup lang="ts">
import { ref, computed } from "vue";
import { Search, Sparkles } from "lucide-vue-next";

// 1. 타입 정의
type SearchMode = "general" | "ai";

// 2. 이벤트 정의: 검색어(query)와 모드(mode)를 함께 전달
const emit = defineEmits<{
  (e: "search", query: string, mode: SearchMode): void;
}>();

// 3. 상태 관리
const searchQuery = ref("");
const isFocused = ref(false);
const currentMode = ref<SearchMode>("general"); // 초기값 설정 (기획에 따라 변경 가능)

// 4. 모드별 설정 (Computed) - 템플릿 로직 간소화
const modeConfig = computed(() => {
  if (currentMode.value === "general") {
    return {
      placeholder: "도서명, 저자, 키워드를 입력하세요",
      helperText: "데이터베이스에서 일치하는 도서를 빠르게 검색합니다.",
      icon: Search,
      iconColor: "text-slate-400",
      // 일반 모드: 차분한 Indigo 테두리
      activeBorder: "linear-gradient(135deg, #6366F1, #8B5CF6)",
      inactiveBorder:
        "linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.2))",
      glow: "none",
      btnClass: "bg-indigo-600 shadow-lg shadow-indigo-500/25",
    };
  } else {
    return {
      placeholder: "지금 당신의 고민이나 궁금한 문장을 들려주세요",
      helperText:
        "AI가 도서 데이터를 분석하여 당신에게 필요한 구절과 통찰을 찾아줍니다.",
      icon: Sparkles,
      iconColor: "text-cyan-400",
      // AI 모드: 화려한 Cyan-Indigo 그라데이션 및 Glow
      activeBorder: "linear-gradient(135deg, #22D3EE, #6366F1)",
      inactiveBorder:
        "linear-gradient(135deg, rgba(34, 211, 238, 0.3), rgba(99, 102, 241, 0.3))",
      glow: "0 0 20px rgba(34, 211, 238, 0.3), 0 0 40px rgba(99, 102, 241, 0.2)",
      btnClass:
        "bg-gradient-to-br from-cyan-500 to-indigo-600 shadow-lg shadow-cyan-500/25",
    };
  }
});

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    emit("search", searchQuery.value.trim(), currentMode.value);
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
    <div class="flex justify-center gap-8 mb-6">
      <button
        @click="currentMode = 'general'"
        class="pb-2 text-sm font-medium transition-all duration-300 relative"
        :class="
          currentMode === 'general'
            ? 'text-white'
            : 'text-slate-500 hover:text-slate-300'
        "
      >
        일반 검색
        <span
          v-if="currentMode === 'general'"
          class="absolute bottom-0 left-0 w-full h-[2px] bg-indigo-500 rounded-full transition-all"
        ></span>
      </button>

      <button
        @click="currentMode = 'ai'"
        class="pb-2 text-sm font-medium transition-all duration-300 relative"
        :class="
          currentMode === 'ai'
            ? 'text-white'
            : 'text-slate-500 hover:text-slate-300'
        "
      >
        AI 통찰 검색
        <span
          v-if="currentMode === 'ai'"
          class="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full transition-all"
        ></span>
      </button>
    </div>

    <div
      class="relative rounded-2xl p-[1px] mb-4 transition-all duration-500"
      :style="{
        background: isFocused
          ? modeConfig.activeBorder
          : modeConfig.inactiveBorder,
        boxShadow: isFocused ? modeConfig.glow : 'none',
      }"
    >
      <div
        class="relative rounded-2xl px-6 py-4 flex items-center gap-4 bg-[#0F172A]/90 backdrop-blur-xl transition-all"
      >
        <component
          :is="modeConfig.icon"
          class="w-5 h-5 transition-colors duration-300"
          :class="isFocused ? modeConfig.iconColor : 'text-slate-500'"
        />

        <input
          type="text"
          v-model="searchQuery"
          @keydown="handleKeyPress"
          @focus="isFocused = true"
          @blur="isFocused = false"
          :placeholder="modeConfig.placeholder"
          class="flex-1 bg-transparent text-white placeholder:text-slate-500 outline-none tracking-tight text-lg transition-all"
        />

        <button
          @click="handleSearch"
          class="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group"
          :class="isFocused ? modeConfig.btnClass : 'bg-slate-800'"
        >
          <Search
            class="w-5 h-5 text-white transition-transform group-hover:scale-110"
          />
        </button>
      </div>
    </div>

    <!-- p class="text-center text-slate-400 text-sm tracking-tight animate-pulse">
      AI가 도서 데이터를 분석하여 당신에게 필요한 구절과 통찰을 찾아줍니다.
    </p>    < -->
    <p class="text-center text-slate-400 text-sm tracking-tight animate-pulse">
      {{ modeConfig.helperText }}
    </p>
  </div>
</template>
