<script setup lang="ts">
import { Search } from "lucide-vue-next";
import { useSearchInput } from "./composables/useSearchInput";

const emit = defineEmits<{
  (e: "search", query: string): void;
}>();

const { searchQuery, isFocused, handleKeyPress } = useSearchInput();

const config = {
  placeholder: "도서명, 저자, 키워드를 입력하세요",
  helperText: "데이터베이스에서 일치하는 도서를 빠르게 검색합니다.",
  icon: Search,
  iconColor: "text-slate-400",
  activeBorder: "linear-gradient(135deg, #6366F1, #8B5CF6)",
  inactiveBorder:
    "linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.2))",
  glow: "none",
  btnClass: "bg-indigo-600 shadow-lg shadow-indigo-500/25",
};

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    emit("search", searchQuery.value.trim());
  }
};

const onKeyPress = (e: KeyboardEvent) => {
  handleKeyPress(e, handleSearch);
};
</script>

<template>
  <div>
    <div
      class="relative rounded-2xl p-[1px] mb-4 transition-all duration-500"
      :style="{
        background: isFocused
          ? config.activeBorder
          : config.inactiveBorder,
        boxShadow: isFocused ? config.glow : 'none',
      }"
    >
      <div
        class="relative rounded-2xl px-6 py-4 flex items-center gap-4 bg-[#0F172A]/90 backdrop-blur-xl transition-all"
      >
        <component
          :is="config.icon"
          class="w-5 h-5 transition-colors duration-300"
          :class="isFocused ? config.iconColor : 'text-slate-500'"
        />

        <input
          type="text"
          v-model="searchQuery"
          @keydown="onKeyPress"
          @focus="isFocused = true"
          @blur="isFocused = false"
          :placeholder="config.placeholder"
          class="flex-1 bg-transparent text-white placeholder:text-slate-500 outline-none tracking-tight text-lg transition-all"
        />

        <button
          @click="handleSearch"
          class="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group"
          :class="isFocused ? config.btnClass : 'bg-slate-800'"
        >
          <Search
            class="w-5 h-5 text-white transition-transform group-hover:scale-110"
          />
        </button>
      </div>
    </div>

    <p class="text-center text-slate-400 text-sm tracking-tight animate-pulse">
      {{ config.helperText }}
    </p>
  </div>
</template>

