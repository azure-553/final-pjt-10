<script setup lang="ts">
import { useRouter } from "vue-router";

import MeshBackground from "@/components/design-system/MeshBackground.vue";
import AISearchBar from "@/components/features/AISearchBar.vue";
import BookCard from "@/components/features/BookCard.vue";
import { TrendingUp } from "lucide-vue-next"; // TrendingUp 추가
import CategoryCard from "@/components/features/CategoryCard.vue";

// Data
import { popularBooks, categories } from "@/data/mockData";
import type { Book } from "@/types";

const router = useRouter();

// Event Handlers
const handleSearch = (query: string) => {
  // 검색 결과 페이지로 이동
  router.push({ 
    path: '/ai-search-result',    // 라우터 설정에 맞춘 경로
    query: { q: query } // 쿼리 파라미터 전달
  });
};

const handleBookClick = (book: Book) => {
  console.log('Book clicked:', book?.title);
  
  // [핵심] 상세 페이지로 이동
  // /book/:id 경로로 이동합니다.
  router.push(`/book-detail/${book.id}`);
};

const handleCategoryClick = (id: number) => {
  console.log("Category clicked:", id);
};
</script>

<template>
  <div class="min-h-screen bg-[#0F172A] relative overflow-x-hidden font-sans">
    <MeshBackground />

    <div class="relative z-10">
      <main class="pt-32 px-4 md:px-8 pb-16">
        <div class="max-w-7xl mx-auto">
          <div
            class="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000"
          >
            <h2
              class="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight leading-tight"
            >
              당신의 다음
              <span
                class="block mt-2 bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent"
              >
                통찰을 발견하세요
              </span>
            </h2>
            <p class="text-slate-300 text-lg tracking-tight">
              AI가 당신의 취향을 분석해 딱 맞는 실마리를 찾아드려요
            </p>
          </div>

          <AISearchBar @search="handleSearch" />

          <section
            class="mb-20 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300"
          >
            <div class="flex items-center gap-2 mb-8">
              <TrendingUp class="w-6 h-6 text-indigo-400" />

              <h3
                class="text-2xl md:text-3xl font-bold text-white tracking-tight"
              >
                지금, 독자들이 주목하는
                <span class="text-cyan-400"> 실시간 통찰 </span>
              </h3>
            </div>

            <div
              class="w-full flex gap-6 overflow-x-auto scrollbar-hide pb-4 flex-nowrap"
            >
              <BookCard
                v-for="(book, index) in popularBooks"
                :key="book.id"
                :book="book"
                :index="index"
                @click="handleBookClick"
              />
              <div class="w-10 flex-shrink-0"></div>
            </div>
          </section>

          <section
            class="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500"
          >
            <div class="mb-8">
              <h3
                class="text-2xl md:text-3xl font-bold text-white tracking-tight"
              >
                나만을 위한
                <span
                  class="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
                >
                  맞춤형 책장
                </span>
              </h3>
            </div>

            <div
              class="w-full flex gap-6 overflow-x-auto scrollbar-hide pb-4 flex-nowrap"
            >
              <CategoryCard
                v-for="cat in categories"
                :key="cat.id"
                :category="cat"
                @click="handleCategoryClick"
              />
              <div class="w-10 flex-shrink-0"></div>
            </div>
          </section>
        </div>
      </main>
    </div>
  </div>
</template>
