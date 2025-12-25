<script setup lang="ts">
import { ChevronRight } from "lucide-vue-next";
import { useRouter } from "vue-router";
import { validateTags } from "@/data/mockData";
import type { BookDetail, Theme } from "@/types";
import GeneralSearchBookCard from "./GeneralSearchBookCard.vue";

const props = defineProps<{
  theme: Theme;
  books: BookDetail[];
  isLoading?: boolean;
}>();

const emit = defineEmits<{
  (e: "book-click", book: BookDetail): void;
}>();

const router = useRouter();

const handleViewAll = () => {
  // MASTER_TAGS에 있는 태그만 필터링하여 전달
  // theme.tags는 쉼표로 구분된 문자열이므로 validateTags가 처리
  const validTags = validateTags(props.theme.tags);
  if (validTags.length > 0) {
    router.push({
      path: "/books",
      query: { tags: validTags.join(",") },
    });
  }
};

const isPopular = (book: BookDetail) => {
  // customer_review_rank가 높으면 인기 상승 배지 표시
  return book.customer_review_rank <= 100;
};
</script>

<template>
  <div class="space-y-4">
    <!-- 도서 리스트 -->
    <div
      v-if="isLoading"
      class="flex gap-6 overflow-x-auto scrollbar-hide pb-4 [contain:content]"
    >
      <div
        v-for="i in 8"
        :key="i"
        class="flex-shrink-0 w-[200px] space-y-4 animate-pulse"
      >
        <div
          class="rounded-2xl aspect-[2/3] bg-white/5 border border-white/10"
        ></div>
        <div class="space-y-2">
          <div class="h-4 w-3/4 bg-white/5 rounded"></div>
          <div class="h-3 w-1/2 bg-white/5 rounded"></div>
        </div>
      </div>
    </div>

    <div
      v-else-if="books.length > 0"
      class="flex gap-6 overflow-x-auto scrollbar-hide pb-4 [contain:content]"
    >
      <div
        v-for="(book, index) in books.slice(0, 8)"
        :key="book.isbn13"
        class="relative flex-shrink-0"
      >
        <GeneralSearchBookCard
          :book="book"
          :index="index"
          @click="emit('book-click', book)"
        />
        <!-- 인기 상승 배지 -->
        <div
          v-if="isPopular(book)"
          class="absolute top-2 right-2 px-2 py-1 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold shadow-lg z-10"
        >
          인기 상승
        </div>
      </div>
      <div class="w-10 flex-shrink-0"></div>
    </div>

    <!-- 빈 상태 메시지 -->
    <div
      v-else-if="!isLoading && books.length === 0"
      class="text-center py-12 text-slate-400"
    >
      <p class="text-sm">해당 테마의 도서를 찾을 수 없습니다.</p>
      <p class="text-xs mt-2 text-slate-500">다른 테마를 선택해보세요.</p>
    </div>

    <!-- 전체 결과 보기 버튼 -->
    <div v-if="!isLoading && books.length > 0" class="flex justify-center">
      <button
        @click="handleViewAll"
        class="px-6 py-3 rounded-xl border border-[#6366F1] text-[#6366F1] hover:bg-[#6366F1]/10 transition-all duration-300 flex items-center gap-2 font-medium group"
      >
        <span>전체 결과 보기</span>
        <ChevronRight
          class="w-4 h-4 transition-transform group-hover:translate-x-1"
        />
      </button>
    </div>
  </div>
</template>
