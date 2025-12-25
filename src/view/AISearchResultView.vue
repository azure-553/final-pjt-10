<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Sparkles, ArrowRight, BookOpen, AlertCircle } from "lucide-vue-next";

import MeshBackground from "@/components/design-system/MeshBackground.vue";
import AIInsightCard from "@/components/features/AIInsightCard.vue";

// API
import { fetchAIRecommendations } from "@/api/books";
import type { BookResult } from "@/types";

const route = useRoute();
const router = useRouter();

const query = ref((route.query.q as string) || "");
const isLoading = ref(true);
const error = ref<string | null>(null);

// Data for UI
const analysisText = ref(""); // 타이핑 효과에 들어갈 텍스트
const recommendedBooks = ref<BookResult[]>([]);
const relatedKeywords = ref<string[]>([]); // 검색 키워드 기반 태그

// Loading message animation
const loadingDots = ref(0);
let loadingInterval: ReturnType<typeof setInterval> | null = null;

// Loading message states
const loadingMessage = ref("");
const loadingSubMessage = ref("");

const startLoadingAnimation = () => {
  loadingDots.value = 0;
  loadingInterval = setInterval(() => {
    loadingDots.value = (loadingDots.value + 1) % 4; // 0, 1, 2, 3 순환
  }, 500);
};

const stopLoadingAnimation = () => {
  if (loadingInterval) {
    clearInterval(loadingInterval);
    loadingInterval = null;
  }
};

// Query pattern analysis function
const analyzeQueryPattern = (
  query: string
): {
  message: string;
  subMessage: string;
} => {
  const lowerQuery = query.toLowerCase();

  // 질문형 패턴 감지
  const questionPatterns = [
    "어떻게",
    "왜",
    "무엇",
    "어디서",
    "언제",
    "누가",
    "어떤",
    "어느",
    "무엇을",
    "어떻게",
  ];
  const isQuestion = questionPatterns.some((pattern) =>
    lowerQuery.includes(pattern)
  );

  // 가격 관련 패턴 감지
  const pricePatterns = ["만원", "원 이하", "가격", "비싼", "싼", "저렴"];
  const hasPrice =
    pricePatterns.some((pattern) => lowerQuery.includes(pattern)) ||
    /\d+원/.test(lowerQuery);

  if (isQuestion) {
    return {
      message: `"${query}"에 대해 생각중`,
      subMessage: "당신의 질문을 분석하고 있습니다...",
    };
  } else if (hasPrice) {
    return {
      message: `"${query}"에 대해 생각중`,
      subMessage: "가격 조건에 맞는 도서를 찾고 있습니다...",
    };
  } else {
    return {
      message: `"${query}"에 대해 생각중`,
      subMessage: "관련 도서를 검색하고 있습니다...",
    };
  }
};

// API 호출 및 데이터 로드
const loadAIResults = async (searchQuery: string) => {
  if (!searchQuery) return;

  try {
    isLoading.value = true;
    error.value = null;
    recommendedBooks.value = [];
    analysisText.value = "";

    // 초기 로딩 메시지 설정 (쿼리 패턴 분석)
    const initialMessage = analyzeQueryPattern(searchQuery);
    loadingMessage.value = initialMessage.message;
    loadingSubMessage.value = initialMessage.subMessage;

    startLoadingAnimation();

    const data = await fetchAIRecommendations(searchQuery);

    // 2. 결과 데이터 매핑
    recommendedBooks.value = data.results;

    // API 응답 기반 로딩 메시지 업데이트
    const keywords = data.query_analysis.search_keyword;
    const hasPrice = data.query_analysis.max_price;

    if (hasPrice) {
      loadingMessage.value = `"${keywords}" 키워드로 ${data.count}권의 도서를 발견했습니다`;
      loadingSubMessage.value = `가격 조건을 고려하여 ${data.count}권을 선정했습니다`;
    } else {
      loadingMessage.value = `"${keywords}" 키워드로 ${data.count}권의 도서를 발견했습니다`;
      loadingSubMessage.value = "AI가 최적의 도서를 찾았습니다";
    }

    // 3. AI 분석 멘트 생성 (API 응답 기반으로 문장 조합)
    const priceInfo = hasPrice
      ? ` ${data.query_analysis.max_price!.toLocaleString()}원 이하의`
      : "";

    // 타이핑 될 텍스트 구성 (더 자연스럽고 전문적이면서도 친근한 톤)
    analysisText.value =
      `당신의 질문을 분석한 결과, '${keywords}'와 관련된 도서들을 발견했습니다.\n\n` +
      `AI가 도서 데이터를 분석하여${priceInfo} 가장 적합한 ${data.count}권의 도서를 선정했습니다. ` +
      `각 도서별 추천 사유와 함께 당신을 위한 통찰을 확인해보세요.`;

    // 4. 연관 키워드 추출 (태그 활용)
    const allTags = data.results.flatMap((book) => book.tags);
    // 중복 제거 및 상위 5개
    relatedKeywords.value = [...new Set(allTags)].slice(0, 5);
  } catch (err: any) {
    console.error(err);
    error.value = "AI 분석 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.";
  } finally {
    isLoading.value = false;
    stopLoadingAnimation();
  }
};

onMounted(() => {
  loadAIResults(query.value);
});

// 검색어가 바뀌면 재검색 (URL 변경 감지)
watch(
  () => route.query.q,
  (newQ) => {
    if (newQ) {
      query.value = newQ as string;
      loadAIResults(newQ as string);
    }
  }
);

const handleBookClick = (book: BookResult) => {
  // ISBN을 사용하여 상세 페이지로 이동 (상세 페이지도 ISBN 대응 수정 필요할 수 있음)
  router.push(`/book/${book.isbn13}`);
};

onUnmounted(() => {
  stopLoadingAnimation();
});
</script>

<template>
  <div
    class="min-h-screen bg-[#0F172A] relative overflow-x-hidden font-sans pb-20"
  >
    <MeshBackground />

    <div class="relative z-10">
      <main class="pt-24 px-4 md:px-8">
        <div class="max-w-5xl mx-auto">
          <div
            class="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700"
          >
            <div class="flex items-center gap-2 mb-2 text-cyan-400">
              <Sparkles class="w-5 h-5" />
              <span class="text-sm font-medium tracking-wide uppercase"
                >AI Search Analysis</span
              >
            </div>
            <h1
              class="text-3xl md:text-4xl font-bold text-white tracking-tight break-keep"
            >
              "{{ query }}"
            </h1>
          </div>

          <div v-if="isLoading" class="space-y-6">
            <!-- Loading message -->
            <div
              class="mb-6 p-6 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 border border-cyan-500/20 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <div class="flex items-center gap-3">
                <div
                  class="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 animate-pulse"
                >
                  <Sparkles class="w-5 h-5 text-white" />
                </div>
                <div class="flex-1">
                  <p class="text-white text-lg font-medium tracking-tight">
                    {{ loadingMessage
                    }}<span v-for="i in loadingDots" :key="i">.</span>
                  </p>
                  <p class="text-cyan-300/70 text-sm mt-1">
                    {{ loadingSubMessage }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Skeleton UI -->
            <div class="space-y-6 animate-pulse">
              <div
                class="h-48 rounded-2xl bg-white/5 border border-white/10"
              ></div>
              <div class="space-y-4">
                <div
                  class="h-40 rounded-xl bg-white/5 border border-white/10"
                ></div>
                <div
                  class="h-40 rounded-xl bg-white/5 border border-white/10"
                ></div>
              </div>
            </div>
          </div>

          <div v-else-if="error" class="text-center py-20 animate-in fade-in">
            <AlertCircle class="w-12 h-12 text-red-400 mx-auto mb-4" />
            <p class="text-slate-300">{{ error }}</p>
            <button
              @click="loadAIResults(query)"
              class="mt-4 px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              다시 시도
            </button>
          </div>

          <div v-else>
            <AIInsightCard v-if="analysisText" :response="analysisText" />

            <div
              class="mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300"
            >
              <h3
                class="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-2"
              >
                <BookOpen class="w-6 h-6 text-indigo-400" />
                추천 도서 목록
                <span class="text-sm font-normal text-slate-500 ml-1"
                  >({{ recommendedBooks.length }})</span
                >
              </h3>

              <div class="grid grid-cols-1 gap-6">
                <div
                  v-for="(book, index) in recommendedBooks"
                  :key="book.isbn13"
                  @click="handleBookClick(book)"
                  class="group cursor-pointer rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1 bg-[#1E293B]/50 backdrop-blur-sm"
                  :style="{ animationDelay: `${index * 100}ms` }"
                >
                  <div class="flex flex-col md:flex-row">
                    <div
                      class="p-6 md:w-1/3 flex gap-5 bg-gradient-to-br from-white/5 to-transparent"
                    >
                      <div
                        class="w-24 h-36 rounded shadow-xl flex-shrink-0 overflow-hidden"
                      >
                        <img
                          :src="book.cover"
                          :alt="book.title"
                          class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div class="flex-1 min-w-0 flex flex-col justify-center">
                        <h4
                          class="text-white font-bold text-lg leading-tight mb-2 group-hover:text-cyan-300 transition-colors line-clamp-2"
                        >
                          {{ book.title }}
                        </h4>
                        <p class="text-indigo-200 text-sm mb-3">
                          {{ book.author }}
                        </p>
                        <div class="flex flex-wrap gap-2">
                          <span
                            v-for="tag in book.tags.slice(0, 2)"
                            :key="tag"
                            class="text-xs px-2 py-1 rounded bg-white/10 text-slate-300"
                          >
                            #{{ tag }}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      class="p-6 md:w-2/3 border-t md:border-t-0 md:border-l border-white/10 flex flex-col justify-center relative"
                    >
                      <Sparkles
                        class="absolute top-6 right-6 w-4 h-4 text-cyan-500/30 group-hover:text-cyan-400 transition-colors"
                      />
                      <p
                        class="text-slate-300 text-sm leading-relaxed italic mb-4"
                      >
                        "{{ book.recommendation_comment }}"
                      </p>

                      <div class="mt-auto flex justify-between items-end">
                        <div class="text-xs text-slate-500">
                          유사도: {{ (book.distance * 100).toFixed(1) }}%
                        </div>
                        <div
                          class="flex items-center gap-1 text-xs text-cyan-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0"
                        >
                          상세보기 <ArrowRight class="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              v-if="relatedKeywords.length > 0"
              class="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500"
            >
              <h3 class="text-lg font-bold text-white mb-4 tracking-tight">
                연관 키워드
              </h3>
              <div class="flex flex-wrap gap-3">
                <span
                  v-for="(keyword, index) in relatedKeywords"
                  :key="index"
                  class="px-4 py-2 rounded-full text-slate-300 text-sm font-medium border border-white/10 bg-white/5"
                >
                  # {{ keyword }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
