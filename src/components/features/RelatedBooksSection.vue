<script setup lang="ts">
import type { RelatedBook } from "@/types";

const props = defineProps<{
  relatedBooks: RelatedBook[];
}>();

const emit = defineEmits<{
  "book-click": [isbn13: string];
}>();

const handleBookClick = (isbn13: string) => {
  emit("book-click", isbn13);
};
</script>

<template>
  <section
    v-if="relatedBooks.length > 0"
    class="mb-16 animate-in fade-in slide-in-from-bottom-4 delay-100"
  >
    <h2 class="text-xl font-bold text-white mb-6 flex items-center gap-2">
      이 책과 연관된 도서
      <span
        class="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs"
      >
        {{ relatedBooks.length }}
      </span>
    </h2>

    <div class="flex gap-5 overflow-x-auto pb-6 -mx-4 px-4 scrollbar-hide">
      <div
        v-for="recBook in relatedBooks"
        :key="recBook.isbn13"
        class="flex-shrink-0 w-[140px] group cursor-pointer"
        @click="handleBookClick(recBook.isbn13)"
      >
        <div
          class="relative w-full aspect-[1/1.5] mb-3 rounded-lg overflow-hidden shadow-lg border border-white/5 transition-transform duration-300"
        >
          <img
            :src="recBook.cover"
            :alt="recBook.title"
            class="w-full h-full object-cover"
            loading="lazy"
          />
          <div
            class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
          >
            <span
              class="text-white text-xs border border-white/50 px-2 py-1 rounded-full backdrop-blur-sm"
              >상세보기</span
            >
          </div>
        </div>
        <h3
          class="text-sm font-bold text-slate-200 line-clamp-2 mb-1 group-hover:text-cyan-400 transition-colors"
        >
          {{ recBook.title }}
        </h3>
        <p class="text-xs text-slate-500 truncate">
          {{ recBook.author }}
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* 가로 스크롤바 숨기기 (연관 도서용) */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
