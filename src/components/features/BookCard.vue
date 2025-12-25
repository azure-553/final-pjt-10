<script setup lang="ts">
import { computed } from "vue";
import { TrendingUp } from "lucide-vue-next";
import type { BookDetail } from "@/types";

const props = defineProps<{
  book: BookDetail;
  index: number;
}>();

const emit = defineEmits<{
  (e: "click", book: BookDetail): void;
}>();

// view_count 기준으로 인기 급상승 여부 판단
// view_count가 높은 상위 도서에 배지 표시 (예: 50 이상)
const isPopular = computed(() => {
  // view_count가 50 이상이면 인기 급상승으로 표시
  return props.book.view_count >= 50;
});
</script>

<template>
  <div
    @click="emit('click', book)"
    class="group relative flex-shrink-0 w-[200px] cursor-pointer"
  >
    <div
      class="relative rounded-2xl overflow-hidden aspect-[2/3] mb-4 transition-all duration-300"
      :class="[
        isPopular ? 'border-2 border-[#C4B5FD]' : 'border border-white/10',
      ]"
    >
      <img
        :src="book.cover"
        :alt="book.title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      <div
        class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"
      ></div>

      <div
        v-if="isPopular"
        class="absolute top-3 right-3 px-2 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center gap-1 shadow-lg z-10"
      >
        <TrendingUp class="w-3 h-3 text-white" />
        <span class="text-[10px] font-bold text-white uppercase tracking-wider"
          >인기 급상승</span
        >
      </div>
    </div>

    <div class="space-y-1">
      <h3
        class="text-white font-medium truncate group-hover:text-cyan-400 transition-colors"
      >
        {{ book.title }}
      </h3>
      <p class="text-sm text-slate-400 truncate">{{ book.author }}</p>
      <div class="flex items-center gap-2 text-xs text-slate-400">
        <span>조회 {{ book.view_count }}</span>
        <span>·</span>
        <span>리뷰 {{ book.review_count }}</span>
      </div>
    </div>
  </div>
</template>
