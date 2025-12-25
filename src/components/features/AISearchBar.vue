<script setup lang="ts">
import { ref } from "vue";
import GeneralSearchInput from "./GeneralSearchInput.vue";
import AISearchInput from "./AISearchInput.vue";

type SearchMode = "general" | "ai";

const emit = defineEmits<{
  (e: "search", query: string, mode: SearchMode): void;
}>();

const currentMode = ref<SearchMode>("general");

const handleGeneralSearch = (query: string) => {
  emit("search", query, "general");
};

const handleAISearch = (query: string) => {
  emit("search", query, "ai");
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

    <GeneralSearchInput
      v-if="currentMode === 'general'"
      @search="handleGeneralSearch"
    />
    <AISearchInput v-else @search="handleAISearch" />
  </div>
</template>
