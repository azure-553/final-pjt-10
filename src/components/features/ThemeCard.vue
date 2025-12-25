<script setup lang="ts">
import type { Theme } from "@/types";

const props = defineProps<{
  theme: Theme;
  isActive?: boolean;
}>();

const emit = defineEmits<{
  (e: "click", theme: Theme): void;
}>();

// 쉼표로 구분된 문자열을 배열로 변환
const getTagsArray = (tagsString: string): string[] => {
  return tagsString
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag);
};
</script>

<template>
  <button
    @click="emit('click', theme)"
    class="flex-shrink-0 w-64 p-6 rounded-2xl transition-all duration-300 text-left backdrop-blur-xl border"
    :class="
      isActive
        ? 'bg-gradient-to-br from-white/10 to-white/5 border-indigo-500/50 shadow-lg shadow-indigo-500/20'
        : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
    "
  >
    <div
      class="w-12 h-12 rounded-xl mb-4 flex items-center justify-center bg-gradient-to-br"
      :class="theme.gradient || 'from-indigo-500 to-purple-500'"
    >
      <div class="w-6 h-6 rounded bg-white/20"></div>
    </div>
    <h3
      class="text-lg font-bold text-white mb-2 tracking-tight"
      :class="isActive ? 'text-indigo-300' : ''"
    >
      {{ theme.title }}
    </h3>
    <p class="text-sm text-slate-400 leading-relaxed">
      {{ theme.description }}
    </p>
    <div class="flex flex-wrap gap-2 mt-4">
      <span
        v-for="tag in getTagsArray(theme.tags).slice(0, 3)"
        :key="tag"
        class="text-xs px-2 py-1 rounded-full bg-white/10 text-slate-300"
      >
        #{{ tag }}
      </span>
    </div>
  </button>
</template>
