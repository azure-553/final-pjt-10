<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { TrendingUp } from "lucide-vue-next";

// Components
import MeshBackground from "@/components/design-system/MeshBackground.vue";
import AISearchBar from "@/components/features/AISearchBar.vue";
import BookCard from "@/components/features/BookCard.vue";
import ThemeCard from "@/components/features/ThemeCard.vue";
import ThemeBookList from "@/components/features/ThemeBookList.vue";

// Data & Types
import { themes } from "@/data/mockData";
import { fetchBooksByTags, fetchPopularBooks } from "@/api/books";
import type { BookDetail, Theme } from "@/types";

const router = useRouter();

// 인기 도서 관련 상태
const popularBooks = ref<BookDetail[]>([]);
const isLoadingPopularBooks = ref(true);

// 큐레이션 관련 상태
const selectedTheme = ref<Theme | null>(null);
const themeBooks = ref<BookDetail[]>([]);
const isLoadingThemeBooks = ref(false);

const navigateToSearchResult = (query: string, mode: string) => {
  switch (mode) {
    case "general":
      console.log("Navigating to General Search:", query);
      router.push({
        path: "/books",
        query: { q: query, type: "general" },
      });
      break;

    case "ai":
      console.log("Navigating to AI Insight Search:", query);
      router.push({
        path: "/ai-search-result",
        query: { q: query },
      });
      break;

    default:
      console.warn(`Unknown search mode: ${mode}`);
      router.push({ path: "/books", query: { q: query } });
  }
};

const handleSearch = (query: string, mode: "general" | "ai") => {
  if (!query.trim()) return;
  // 라우팅 함수 호출
  navigateToSearchResult(query, mode);
};

// 인기 도서 로드
const loadPopularBooks = async () => {
  try {
    isLoadingPopularBooks.value = true;
    const books = await fetchPopularBooks(10); // 최대 10개
    popularBooks.value = books;
  } catch (err: any) {
    console.error("인기 도서 로드 실패:", err);
  } finally {
    isLoadingPopularBooks.value = false;
  }
};

const handleBookClick = (book: BookDetail) => {
  router.push(`/book/${book.isbn13}`);
};

onMounted(() => {
  loadPopularBooks();
});

const handleThemeClick = async (theme: Theme) => {
  // 같은 테마를 다시 클릭하면 닫기
  if (selectedTheme.value?.id === theme.id) {
    selectedTheme.value = null;
    themeBooks.value = [];
    return;
  }

  selectedTheme.value = theme;
  isLoadingThemeBooks.value = true;
  themeBooks.value = [];

  try {
    // 쉼표로 구분된 문자열을 배열로 변환
    const tagsArray = theme.tags.split(",").map((tag) => tag.trim());
    console.log("[Theme] 원본 태그:", theme.tags);
    console.log("[Theme] 변환된 태그 배열:", tagsArray);

    const books = await fetchBooksByTags(tagsArray);
    console.log("[Theme] API 응답 도서 수:", books.length);
    console.log("[Theme] API 응답 데이터:", books);

    themeBooks.value = books;

    if (books.length === 0) {
      console.warn("[Theme] 도서 목록이 비어있습니다. 태그를 확인해주세요.");
    }
  } catch (err: any) {
    console.error("테마 도서 로드 실패:", err);
    console.error("에러 상세:", err.response?.data || err.message);
    // 에러 발생 시 사용자에게 알림 (선택적)
    alert("도서를 불러오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
  } finally {
    isLoadingThemeBooks.value = false;
  }
};

const handleThemeBookClick = (book: BookDetail) => {
  router.push(`/book/${book.isbn13}`);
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
                <span
                  class="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent"
                >
                  실시간 통찰
                </span>
              </h3>
            </div>

            <div
              v-if="isLoadingPopularBooks"
              class="w-full flex gap-6 overflow-x-auto scrollbar-hide pb-4 flex-nowrap [contain:content]"
            >
              <div
                v-for="i in 5"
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
              v-else
              class="w-full flex gap-6 overflow-x-auto scrollbar-hide pb-4 flex-nowrap [contain:content]"
            >
              <BookCard
                v-for="(book, index) in popularBooks"
                :key="book.isbn13"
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

            <!-- 테마 카드 -->
            <div
              class="flex gap-6 overflow-x-auto scrollbar-hide pb-4 [contain:content]"
            >
              <ThemeCard
                v-for="theme in themes"
                :key="theme.id"
                :theme="theme"
                :is-active="selectedTheme?.id === theme.id"
                @click="handleThemeClick"
              />
              <div class="w-10 flex-shrink-0"></div>
            </div>

            <!-- 선택된 테마의 도서 리스트 -->
            <div
              v-if="selectedTheme"
              class="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <ThemeBookList
                :theme="selectedTheme"
                :books="themeBooks"
                :is-loading="isLoadingThemeBooks"
                @book-click="handleThemeBookClick"
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  </div>
</template>
