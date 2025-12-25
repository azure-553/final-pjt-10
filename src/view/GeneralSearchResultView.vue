<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Search, BookOpen, AlertCircle, X, Sparkles } from "lucide-vue-next";

import MeshBackground from "@/components/design-system/MeshBackground.vue";
import GeneralSearchBookCard from "@/components/features/GeneralSearchBookCard.vue";
import FilterChip from "@/components/features/FilterChip.vue";

// API
import { fetchGeneralSearch, fetchBooksByTags } from "@/api/books";
import { validateTags } from "@/data/mockData";
import type { BookDetail } from "@/types";

const route = useRoute();
const router = useRouter();

// 검색어 상태
const query = ref((route.query.q as string) || "");
const searchInput = ref((route.query.q as string) || "");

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
    selectedTags.value = validateTags(rawTags);
  }
};

// API 호출 및 데이터 로드
const loadSearchResults = async (searchQuery?: string) => {
  try {
    isLoading.value = true;
    error.value = null;
    searchResults.value = [];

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

watch(
  () => route.query.q,
  (newQ) => {
    if (newQ) {
      query.value = newQ as string;
      searchInput.value = newQ as string;
      selectedTags.value = [];
      loadSearchResults(newQ as string);
    }
  }
);

watch(
  () => route.query.tags,
  () => {
    parseTagsFromUrl();
    if (selectedTags.value.length > 0) {
      query.value = "";
      searchInput.value = "";
      loadSearchResults();
    }
  }
);

const handleSearch = () => {
  const targetQuery = searchInput.value.trim();
  if (!targetQuery) return;

  selectedTags.value = [];
  query.value = targetQuery;
  router.push({
    path: "/books",
    query: { q: targetQuery },
  });
};

const handleClearInput = () => {
  searchInput.value = "";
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
          <div
            class="flex flex-col items-center mb-16 animate-in fade-in slide-in-from-top-4 duration-700"
          >
            <h2
              class="text-slate-400 text-sm font-medium mb-4 tracking-widest uppercase"
            ></h2>

            <div class="relative w-full max-w-2xl group">
              <div
                class="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl opacity-20 group-focus-within:opacity-50 group-focus-within:blur-lg transition-all duration-500"
              ></div>

              <div
                class="relative flex items-center bg-[#0F172A]/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 group-focus-within:border-cyan-500/50 group-focus-within:ring-1 group-focus-within:ring-cyan-500/20"
              >
                <div
                  class="pl-5 text-slate-400 group-focus-within:text-cyan-400 transition-colors"
                >
                  <Search class="w-6 h-6" />
                </div>

                <input
                  v-model="searchInput"
                  @keyup.enter="handleSearch"
                  type="text"
                  placeholder="도서명, 저자, 또는 키워드..."
                  class="w-full h-14 bg-transparent border-none outline-none text-lg text-white placeholder:text-slate-500 px-4 focus:ring-0"
                  autocomplete="off"
                />

                <button
                  v-if="searchInput"
                  @click="handleClearInput"
                  class="p-2 mr-1 text-slate-500 hover:text-white transition-colors"
                >
                  <X class="w-5 h-5" />
                </button>

                <button
                  @click="handleSearch"
                  class="m-1.5 h-11 px-6 rounded-xl bg-gradient-to-br from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold shadow-lg shadow-cyan-900/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                >
                  <Search class="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
          <div
            v-if="selectedTags.length > 0"
            class="mb-8 flex flex-wrap justify-start gap-3 animate-in fade-in slide-in-from-bottom-4 duration-500"
          >
            <FilterChip
              v-for="tag in selectedTags"
              :key="tag"
              :tag="tag"
              @remove="handleRemoveTag"
            />
          </div>

          <div
            v-if="query || selectedTags.length > 0"
            class="mb-8 text-left animate-in fade-in slide-in-from-bottom-4 duration-700"
          >
            <h1
              v-if="query"
              class="text-3xl md:text-4xl font-bold text-white tracking-tight break-keep"
            >
              "<span
                class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400"
                >{{ query }}</span
              >" 검색 결과
            </h1>
            <h1
              v-else-if="selectedTags.length > 0"
              class="text-3xl md:text-4xl font-bold text-white tracking-tight break-keep"
            >
              #태그 검색 결과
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
            class="text-center py-24 animate-in fade-in border border-white/5 rounded-3xl bg-white/[0.02]"
          >
            <BookOpen
              class="w-16 h-16 text-slate-600 mx-auto mb-6 stroke-[1.5]"
            />
            <h3 class="text-xl font-bold text-white mb-2">
              검색 결과가 없습니다
            </h3>
            <p class="text-slate-400">다른 키워드로 검색해보시겠어요?</p>
          </div>

          <div v-else>
            <div
              class="mb-6 flex items-center justify-between animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300"
            >
              <h3
                class="text-xl font-bold text-white tracking-tight flex items-center gap-2"
              >
                <BookOpen class="w-5 h-5 text-indigo-400" />
                Found Books
                <span class="text-sm font-normal text-slate-500 ml-1"
                  >({{ searchResults.length }})</span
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

<style scoped>
input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
input:-webkit-autofill:active {
  -webkit-text-fill-color: white;
  -webkit-box-shadow: 0 0 0px 1000px #0f172a inset;
  transition: background-color 5000s ease-in-out 0s;
}
</style>
