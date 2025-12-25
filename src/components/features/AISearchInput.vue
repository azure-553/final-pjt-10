<script setup lang="ts">
import { Search, Sparkles } from "lucide-vue-next";
import { useSearchInput } from "./composables/useSearchInput";

const emit = defineEmits<{
  (e: "search", query: string): void;
}>();

const { searchQuery, isFocused, handleKeyPress } = useSearchInput();

const config = {
  placeholder: "지금 당신의 고민이나 궁금한 문장을 들려주세요",
  helperText:
    "AI가 도서 데이터를 분석하여 당신에게 필요한 구절과 통찰을 찾아줍니다.",
  icon: Sparkles,
  iconColor: "text-cyan-400",
  activeBorder: "linear-gradient(135deg, #22D3EE, #6366F1)",
  inactiveBorder:
    "linear-gradient(135deg, rgba(34, 211, 238, 0.3), rgba(99, 102, 241, 0.3))",
  glow: "0 0 20px rgba(34, 211, 238, 0.3), 0 0 40px rgba(99, 102, 241, 0.2)",
  btnClass:
    "bg-gradient-to-br from-cyan-500 to-indigo-600 shadow-lg shadow-cyan-500/25",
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
        background: isFocused ? config.activeBorder : config.inactiveBorder,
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
