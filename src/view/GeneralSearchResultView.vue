<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Search, BookOpen, AlertCircle } from "lucide-vue-next";

import MeshBackground from "@/components/design-system/MeshBackground.vue";
import GeneralSearchBookCard from "@/components/features/GeneralSearchBookCard.vue";

// API
import { fetchGeneralSearch } from "@/api/books";
import type { BookDetail } from "@/types";

const route = useRoute();
const router = useRouter();

const query = ref((route.query.q as string) || "");
const isLoading = ref(true);
const error = ref<string | null>(null);
const searchResults = ref<BookDetail[]>([]);

// API 호출 및 데이터 로드
const loadSearchResults = async (searchQuery: string) => {
  if (!searchQuery) {
    isLoading.value = false;
    return;
  }

  try {
    isLoading.value = true;
    error.value = null;
    searchResults.value = [];

    const data = await fetchGeneralSearch(searchQuery);
    searchResults.value = data;
  } catch (err: any) {
    console.error(err);
    error.value = "검색 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.";
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  loadSearchResults(query.value);
});

// 검색어가 바뀌면 재검색 (URL 변경 감지)
watch(
  () => route.query.q,
  (newQ) => {
    if (newQ) {
      query.value = newQ as string;
      loadSearchResults(newQ as string);
    }
  }
);

const handleBookClick = (book: BookDetail) => {
  router.push(`/book/${book.isbn13}`);
};
</script>

<template>
  <div
    class="min-h-screen bg-[#0F172A] relative overflow-x-hidden font-sans pb-20"
  >
    <MeshBackground />

    <div class="relative z-10">
      <main class="pt-24 px-4 md:px-8">
        <div class="max-w-7xl mx-auto">
          <div
            class="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700"
          >
            <h1
              class="text-3xl md:text-4xl font-bold text-white tracking-tight break-keep"
            >
              "{{ query }}"
            </h1>
          </div>

          <div v-if="isLoading" class="space-y-6 animate-pulse">
            <div
              class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
            >
              <div v-for="i in 10" :key="i" class="space-y-4">
                <div
                  class="h-64 rounded-2xl bg-white/5 border border-white/10"
                ></div>
                <div class="space-y-2">
                  <div class="h-4 w-3/4 bg-white/5 rounded"></div>
                  <div class="h-3 w-1/2 bg-white/5 rounded"></div>
                </div>
              </div>
            </div>
          </div>

          <div v-else-if="error" class="text-center py-20 animate-in fade-in">
            <AlertCircle class="w-12 h-12 text-red-400 mx-auto mb-4" />
            <p class="text-slate-300">{{ error }}</p>
            <button
              @click="loadSearchResults(query)"
              class="mt-4 px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              다시 시도
            </button>
          </div>

          <div
            v-else-if="searchResults.length === 0"
            class="text-center py-20 animate-in fade-in"
          >
            <BookOpen class="w-12 h-12 text-slate-500 mx-auto mb-4" />
            <p class="text-slate-300 text-lg mb-2">검색 결과가 없습니다</p>
            <p class="text-slate-500 text-sm">다른 검색어로 시도해보세요.</p>
          </div>

          <div v-else>
            <div
              class="mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300"
            >
              <h3
                class="text-2xl font-bold text-white mb-2 tracking-tight flex items-center gap-2"
              >
                <BookOpen class="w-6 h-6 text-indigo-400" />
                검색 결과
                <span class="text-sm font-normal text-slate-500 ml-1"
                  >({{ searchResults.length }}권)</span
                >
              </h3>
            </div>

            <div
              class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500"
            >
              <GeneralSearchBookCard
                v-for="(book, index) in searchResults"
                :key="book.isbn13"
                :book="book"
                :index="index"
                @click="handleBookClick"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
