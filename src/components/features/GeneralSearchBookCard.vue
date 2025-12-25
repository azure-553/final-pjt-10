<script setup lang="ts">
import { Eye, MessageSquare } from "lucide-vue-next";
import type { BookDetail } from "@/types";

defineProps<{
  book: BookDetail;
  index: number;
}>();

const emit = defineEmits<{
  (e: "click", book: BookDetail): void;
}>();

const formatPrice = (price: number) => {
  return price.toLocaleString("ko-KR");
};
</script>

<template>
  <div
    @click="emit('click', book)"
    class="group relative flex-shrink-0 w-[200px] cursor-pointer"
  >
    <div
      class="relative rounded-2xl overflow-hidden aspect-[2/3] mb-4 transition-all duration-300 border border-white/10 hover:border-indigo-500/50"
    >
      <img
        :src="book.cover"
        :alt="book.title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      <div
        class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"
      ></div>
    </div>

    <div class="space-y-1">
      <h3
        class="text-white font-medium truncate group-hover:text-indigo-400 transition-colors"
      >
        {{ book.title }}
      </h3>
      <p class="text-sm text-slate-400 truncate">{{ book.author }}</p>
      <div class="flex items-center justify-between text-xs text-slate-500">
        <span>{{ formatPrice(book.price_standard) }}원</span>
        <div class="flex items-center gap-2">
          <div class="flex items-center gap-1">
            <Eye class="w-3 h-3" />
            <span>{{ book.view_count }}</span>
          </div>
          <div class="flex items-center gap-1">
            <MessageSquare class="w-3 h-3" />
            <span>{{ book.review_count }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
