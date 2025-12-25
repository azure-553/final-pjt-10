<script setup lang="ts">
import { ref, onMounted, watch, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Search, BookOpen, AlertCircle } from "lucide-vue-next";

import MeshBackground from "@/components/design-system/MeshBackground.vue";
import GeneralSearchBookCard from "@/components/features/GeneralSearchBookCard.vue";
import GeneralSearchInput from "@/components/features/GeneralSearchInput.vue";
import FilterChip from "@/components/features/FilterChip.vue";

// API
import { fetchGeneralSearch, fetchBooksByTags } from "@/api/books";
import { validateTags } from "@/data/mockData";
import type { BookDetail } from "@/types";

const route = useRoute();
const router = useRouter();

const query = ref((route.query.q as string) || "");
const isLoading = ref(true);
const error = ref<string | null>(null);
const searchResults = ref<BookDetail[]>([]);

// 태그 필터 관련
const selectedTags = ref<string[]>([]);

// URL에서 tags 파라미터 추출 및 검증
const parseTagsFromUrl = () => {
  const tagsParam = route.query.tags as string;
  if (tagsParam) {
    const rawTags = tagsParam.split(",").filter((tag) => tag.trim());
    // MASTER_TAGS에 있는 태그만 필터링
    selectedTags.value = validateTags(rawTags);
  }
};

// API 호출 및 데이터 로드
const loadSearchResults = async (searchQuery?: string) => {
  try {
    isLoading.value = true;
    error.value = null;
    searchResults.value = [];

    // tags가 있으면 tags 기반 검색, 없으면 일반 검색
    if (selectedTags.value.length > 0) {
      const data = await fetchBooksByTags(selectedTags.value);
      searchResults.value = data;
    } else if (searchQuery) {
      const data = await fetchGeneralSearch(searchQuery);
      searchResults.value = data;
    } else {
      isLoading.value = false;
      return;
    }
  } catch (err: any) {
    console.error(err);
    error.value = "검색 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.";
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  parseTagsFromUrl();
  if (selectedTags.value.length > 0) {
    loadSearchResults();
  } else {
    loadSearchResults(query.value);
  }
});

// 검색어가 바뀌면 재검색 (URL 변경 감지)
watch(
  () => route.query.q,
  (newQ) => {
    if (newQ) {
      query.value = newQ as string;
      selectedTags.value = [];
      loadSearchResults(newQ as string);
    }
  }
);

// tags 파라미터가 바뀌면 재검색
watch(
  () => route.query.tags,
  () => {
    parseTagsFromUrl();
    if (selectedTags.value.length > 0) {
      query.value = "";
      loadSearchResults();
    }
  }
);

const handleSearch = (searchQuery: string) => {
  selectedTags.value = [];
  query.value = searchQuery;
  router.push({
    path: "/books",
    query: { q: searchQuery },
  });
};

const handleRemoveTag = (tag: string) => {
  selectedTags.value = selectedTags.value.filter((t) => t !== tag);
  if (selectedTags.value.length > 0) {
    router.push({
      path: "/books",
      query: { tags: selectedTags.value.join(",") },
    });
  } else {
    router.push({ path: "/books" });
  }
};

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
          <!-- 검색 Input 바 -->
          <div class="mb-8">
            <GeneralSearchInput @search="handleSearch" />
          </div>

          <!-- 필터 칩 (tags가 있을 때) -->
          <div
            v-if="selectedTags.length > 0"
            class="mb-6 flex flex-wrap gap-3 animate-in fade-in slide-in-from-bottom-4 duration-500"
          >
            <FilterChip
              v-for="tag in selectedTags"
              :key="tag"
              :tag="tag"
              @remove="handleRemoveTag"
            />
          </div>

          <!-- 검색어 또는 태그 표시 -->
          <div
            v-if="query || selectedTags.length > 0"
            class="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700"
          >
            <h1
              v-if="query"
              class="text-3xl md:text-4xl font-bold text-white tracking-tight break-keep"
            >
              "{{ query }}"
            </h1>
            <h1
              v-else-if="selectedTags.length > 0"
              class="text-3xl md:text-4xl font-bold text-white tracking-tight break-keep"
            >
              태그 검색 결과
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
