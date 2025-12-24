<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  ArrowLeft,
  Star,
  Heart,
  CornerDownRight,
  User,
  BookOpen,
  Calendar,
  Tag,
} from "lucide-vue-next";

import MeshBackground from "@/components/design-system/MeshBackground.vue";

import { useAuthStore } from "@/stores/auth";
import {
  fetchBookDetail,
  fetchReviews,
  createReview,
  fetchComments,
  createComment,
} from "@/api/books";
import type { BookDetail, Review, Comment } from "@/types";

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

const isbn = route.params.id as string;

const book = ref<BookDetail | null>(null);
const reviews = ref<Review[]>([]);
const isLoading = ref(true);
const error = ref<string | null>(null);

const newReviewContent = ref("");
const newReviewRating = ref(0);
const isSubmitting = ref(false);

const nearbyLibraries = [
  { id: 1, name: "정독도서관", distance: "1.2km", position: { x: 30, y: 40 } },
  { id: 2, name: "남산도서관", distance: "2.5km", position: { x: 70, y: 60 } },
  { id: 3, name: "용산도서관", distance: "3.1km", position: { x: 60, y: 30 } },
  {
    id: 4,
    name: "마포평생학습관",
    distance: "4.8km",
    position: { x: 20, y: 70 },
  },
  {
    id: 5,
    name: "서대문도서관",
    distance: "5.2km",
    position: { x: 80, y: 20 },
  },
];

// [데이터 로드] 리뷰 목록과 각 리뷰의 댓글을 한 번에 가져옵니다.
const loadData = async () => {
  try {
    isLoading.value = true;

    // 1. 책 정보와 리뷰 목록 조회
    const [bookData, reviewsData] = await Promise.all([
      fetchBookDetail(isbn),
      fetchReviews({ book: isbn }),
    ]);

    book.value = bookData;
    reviews.value = reviewsData;

    // 2. 각 리뷰의 댓글 데이터 병렬 로드 (Eager Loading)
    if (reviews.value.length > 0) {
      await Promise.all(
        reviews.value.map(async (review) => {
          try {
            const comments = await fetchComments(review.id);
            review.comments = comments as unknown as Comment[];
          } catch (err) {
            console.error(`리뷰 ${review.id} 댓글 로드 실패`, err);
            review.comments = [];
          }
        })
      );
    }
  } catch (err) {
    console.error(err);
    error.value = "정보를 불러오는데 실패했습니다.";
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  loadData();
});

// [리뷰 작성]
const submitReview = async () => {
  if (!authStore.isAuthenticated) {
    alert("로그인이 필요한 서비스입니다.");
    router.push("/auth");
    return;
  }
  if (newReviewRating.value === 0) {
    alert("평점을 선택해주세요.");
    return;
  }
  if (!newReviewContent.value.trim()) {
    alert("내용을 입력해주세요.");
    return;
  }

  try {
    isSubmitting.value = true;
    const newReview = await createReview({
      book: isbn,
      content: newReviewContent.value,
      rating: newReviewRating.value,
    });

    newReview.comments = [];
    reviews.value.unshift(newReview);

    newReviewContent.value = "";
    newReviewRating.value = 0;
    alert("리뷰가 등록되었습니다.");
  } catch (err: any) {
    if (err.response && err.response.data && Array.isArray(err.response.data)) {
      alert(err.response.data[0]);
    } else {
      alert("리뷰 등록에 실패했습니다.");
    }
  } finally {
    isSubmitting.value = false;
  }
};

const submitComment = async (review: Review) => {
  if (!authStore.isAuthenticated) {
    alert("로그인이 필요한 서비스입니다.");
    router.push("/auth");
    return;
  }

  const content = review.newCommentContent?.trim();
  if (!content) return;

  try {
    review.isSubmittingComment = true;
    const newComment = await createComment({
      review: review.id,
      content: content,
    });

    if (!review.comments) review.comments = [];
    review.comments.push(newComment as unknown as Comment);

    review.newCommentContent = "";
  } catch (err) {
    console.error("댓글 작성 실패", err);
    alert("댓글 등록 중 오류가 발생했습니다.");
  } finally {
    review.isSubmittingComment = false;
  }
};

const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString();
const formatTime = (dateStr: string) => {
  const date = new Date(dateStr);
  return `${date.getHours()}:${date.getMinutes().toString().padStart(2, "0")}`;
};
const addToLibrary = () => alert("준비 중인 기능입니다.");
const goBack = () => router.back();
</script>

<template>
  <div
    class="min-h-screen bg-[#0F172A] relative overflow-x-hidden font-sans pb-20"
  >
    <MeshBackground />

    <div class="relative z-10">
      <main class="pt-32 px-4 md:px-8">
        <div class="max-w-4xl mx-auto">
          <button
            @click="goBack"
            class="flex items-center gap-2 text-slate-300 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft class="w-5 h-5" />
            <span>돌아가기</span>
          </button>

          <div
            v-if="isLoading"
            class="animate-pulse text-center py-20 text-slate-500"
          >
            Loading...
          </div>
          <div v-else-if="error" class="text-center py-20 text-red-400">
            {{ error }}
          </div>

          <div v-else-if="book">
            <div
              class="flex flex-col md:flex-row gap-8 mb-12 animate-in fade-in slide-in-from-bottom-4"
            >
              <div
                class="w-full md:w-48 aspect-[2/3] flex-shrink-0 rounded-xl overflow-hidden shadow-2xl border border-white/10"
              >
                <img :src="book.cover" class="w-full h-full object-cover" />
              </div>
              <div class="flex-1 py-2">
                <div class="text-cyan-400 text-sm font-medium mb-2">
                  {{ book.category_name }}
                </div>
                <h1
                  class="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight"
                >
                  {{ book.title }}
                </h1>
                <p class="text-lg text-slate-300 mb-6">{{ book.author }}</p>
                <div class="flex gap-3">
                  <button
                    @click="addToLibrary"
                    class="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors"
                  >
                    도서관에 추가
                  </button>
                  <a
                    :href="book.link"
                    target="_blank"
                    class="px-6 py-2.5 rounded-lg border border-white/20 text-slate-300 hover:bg-white/5 transition-colors"
                  >
                    구매하기
                  </a>
                </div>
              </div>
            </div>

            <div
              class="bg-white/5 rounded-2xl p-6 mb-12 border border-white/10"
            >
              <h3 class="text-lg font-bold text-white mb-3">책 소개</h3>
              <p class="text-slate-300 leading-relaxed">
                {{ book.description }}
              </p>
            </div>

            <div
              class="bg-[#1E293B]/80 backdrop-blur-md rounded-2xl p-6 mb-10 border border-white/10 shadow-lg"
            >
              <div class="mb-2 text-sm text-slate-400 font-medium">
                평점 선택
              </div>
              <div class="flex gap-1 mb-4">
                <button
                  v-for="star in 5"
                  :key="star"
                  @click="newReviewRating = star * 2"
                  class="hover:scale-110 transition-transform"
                >
                  <Star
                    class="w-6 h-6"
                    :class="
                      star * 2 <= newReviewRating
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-slate-600'
                    "
                  />
                </button>
              </div>
              <div class="relative">
                <textarea
                  v-model="newReviewContent"
                  placeholder="이 책에 대한 당신만의 통찰(리뷰)을 들려주세요."
                  class="w-full bg-[#0F172A] rounded-xl p-4 text-white placeholder:text-slate-500 outline-none border border-white/5 focus:border-cyan-500/50 transition-colors min-h-[100px] pb-12 resize-none"
                ></textarea>
                <button
                  @click="submitReview"
                  :disabled="isSubmitting"
                  class="absolute bottom-3 right-3 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors disabled:opacity-50"
                >
                  기록하기
                </button>
              </div>
            </div>

            <div class="animate-in fade-in slide-in-from-bottom-4 delay-200">
              <h2
                class="text-xl font-bold text-white mb-6 flex items-center gap-2"
              >
                인사이트 및 토론
                <span
                  class="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-sm"
                  >{{ reviews.length }}</span
                >
              </h2>

              <div class="space-y-6">
                <template v-if="reviews.length > 0">
                  <div
                    v-for="review in reviews"
                    :key="review.id"
                    class="rounded-2xl overflow-hidden shadow-lg transition-all"
                  >
                    <div class="p-6 bg-[#312E81] border border-indigo-500/20">
                      <div class="flex justify-between items-start mb-4">
                        <div class="flex items-center gap-3">
                          <div
                            class="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-indigo-400 flex items-center justify-center text-white font-bold shadow-sm"
                          >
                            {{ review.author_name[0] }}
                          </div>
                          <div>
                            <div class="text-white font-bold text-sm">
                              {{ review.author_name }}
                            </div>
                            <div class="text-xs text-indigo-200">
                              {{ formatDate(review.created_at) }}
                            </div>
                          </div>
                        </div>
                        <div class="flex gap-0.5">
                          <Star
                            v-for="n in 5"
                            :key="n"
                            class="w-4 h-4"
                            :class="
                              n * 2 <= review.rating
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-indigo-900/50'
                            "
                          />
                        </div>
                      </div>

                      <p
                        class="text-indigo-50 leading-relaxed mb-4 whitespace-pre-wrap"
                      >
                        {{ review.content }}
                      </p>

                      <div
                        class="flex items-center gap-4 pt-4 border-t border-indigo-400/20"
                      >
                        <button
                          class="flex items-center gap-1.5 text-xs font-medium text-indigo-200 hover:text-white transition-colors"
                        >
                          <Heart
                            class="w-4 h-4"
                            :class="
                              review.is_liked
                                ? 'fill-pink-400 text-pink-400'
                                : ''
                            "
                          />
                          좋아요 {{ review.like_count }}
                        </button>
                        <div
                          class="flex items-center gap-1.5 text-xs font-medium text-indigo-200"
                        >
                          <CornerDownRight class="w-4 h-4" />
                          댓글
                          {{ review.comments ? review.comments.length : 0 }}
                        </div>
                      </div>
                    </div>

                    <div class="bg-[#1E293B] border-t border-white/5 p-4">
                      <div
                        v-if="review.comments && review.comments.length > 0"
                        class="space-y-3 mb-4"
                      >
                        <div
                          v-for="comment in review.comments"
                          :key="comment.id"
                          class="flex gap-3 group"
                        >
                          <div
                            class="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 flex-shrink-0 mt-1"
                          >
                            <User class="w-4 h-4" />
                          </div>

                          <div class="flex-1">
                            <div class="flex items-baseline gap-2 mb-1">
                              <span class="text-sm font-bold text-slate-200">{{
                                comment.author_name
                              }}</span>
                              <span class="text-xs text-slate-500">{{
                                formatTime(comment.created_at)
                              }}</span>
                            </div>
                            <p class="text-sm text-slate-300 leading-relaxed">
                              {{ comment.content }}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div v-else class="text-xs text-slate-600 mb-4 px-1">
                        아직 댓글이 없습니다.
                      </div>

                      <div class="flex items-center gap-2 mt-2">
                        <div
                          class="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                        >
                          {{ authStore.user?.username?.[0] || "U" }}
                        </div>
                        <div class="flex-1 relative">
                          <input
                            v-model="review.newCommentContent"
                            @keyup.enter="submitComment(review)"
                            type="text"
                            placeholder="댓글을 입력하세요..."
                            class="w-full bg-[#0F172A] border border-white/10 rounded-full px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-indigo-500 transition-colors pr-10"
                          />
                          <button
                            @click="submitComment(review)"
                            :disabled="review.isSubmittingComment"
                            class="absolute right-1.5 top-1.5 w-7 h-7 rounded-full bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center text-white transition-colors disabled:opacity-50"
                          >
                            <CornerDownRight class="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </template>

                <div
                  v-else
                  class="flex flex-col items-center justify-center py-20 bg-[#1E293B]/50 rounded-2xl border border-white/5"
                >
                  <BookOpen
                    class="w-16 h-16 text-slate-600 mb-4 stroke-[1.5]"
                  />
                  <h3 class="text-xl font-bold text-white mb-2">
                    리뷰가 없습니다
                  </h3>
                  <p class="text-slate-400">첫 리뷰를 남겨보세요.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          class="mt-16 animate-in fade-in slide-in-from-bottom-8 duration-1000"
        >
          <h2 class="text-2xl font-bold text-white mb-8 tracking-tight">
            이 책을 만날 수 있는 가까운 도서관
          </h2>

          <div
            class="relative h-[500px] rounded-[20px] overflow-hidden border border-white/10 shadow-2xl"
          >
            <div
              class="absolute inset-0"
              style="
                background: linear-gradient(
                    180deg,
                    rgba(15, 23, 42, 0.95) 0%,
                    rgba(30, 41, 59, 0.95) 100%
                  ),
                  repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 50px,
                    rgba(100, 116, 139, 0.1) 50px,
                    rgba(100, 116, 139, 0.1) 51px
                  ),
                  repeating-linear-gradient(
                    90deg,
                    transparent,
                    transparent 50px,
                    rgba(100, 116, 139, 0.1) 50px,
                    rgba(100, 116, 139, 0.1) 51px
                  );
              "
            >
              <div class="absolute inset-0 opacity-20 pointer-events-none">
                <div
                  class="absolute top-1/4 left-1/4 w-32 h-32 rounded-full blur-[20px]"
                  style="
                    background: radial-gradient(
                      circle,
                      rgba(99, 102, 241, 0.3) 0%,
                      transparent 70%
                    );
                  "
                ></div>
                <div
                  class="absolute bottom-1/3 right-1/3 w-40 h-40 rounded-full blur-[25px]"
                  style="
                    background: radial-gradient(
                      circle,
                      rgba(6, 182, 212, 0.2) 0%,
                      transparent 70%
                    );
                  "
                ></div>
              </div>

              <div
                class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <div
                  class="absolute top-1/2 left-1/2 w-[60px] h-[60px] rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse-ring"
                ></div>
                <div
                  class="absolute top-1/2 left-1/2 w-[40px] h-[40px] rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse-ring-inner"
                ></div>
                <div
                  class="absolute top-1/2 left-1/2 w-[24px] h-[24px] rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_30px_rgba(6,182,212,0.8)]"
                  style="background: rgba(6, 182, 212, 0.5)"
                ></div>
                <div
                  class="relative w-[18px] h-[18px] rounded-full bg-[#06B6D4] shadow-[0_0_25px_rgba(6,182,212,1),0_0_50px_rgba(6,182,212,0.6)]"
                ></div>
              </div>

              <div class="absolute inset-0">
                <div
                  v-for="(library, index) in nearbyLibraries"
                  :key="library.id"
                  class="absolute cursor-pointer group hover:z-10"
                  :style="{
                    left: `${library.position.x}%`,
                    top: `${library.position.y}%`,
                    animationDelay: `${index * 0.2}ms`,
                  }"
                >
                  <div
                    class="relative transition-transform duration-300 group-hover:scale-125"
                  >
                    <BookOpen
                      class="w-8 h-8 text-indigo-500 drop-shadow-[0_0_8px_rgba(99,102,241,0.6)]"
                    />

                    <div
                      class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style="
                        background: rgba(15, 23, 42, 0.95);
                        backdrop-filter: blur(10px);
                        border: 1px solid rgba(255, 255, 255, 0.2);
                      "
                    >
                      <p class="text-white text-xs font-bold">
                        {{ library.name }}
                      </p>
                      <p class="text-cyan-400 text-xs">
                        {{ library.distance }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                class="absolute right-6 top-6 bottom-6 w-80 rounded-2xl p-6 overflow-y-auto custom-scrollbar border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] animate-in slide-in-from-right-4 duration-700 delay-300"
                style="
                  background: rgba(255, 255, 255, 0.05);
                  backdrop-filter: blur(15px);
                "
              >
                <div class="flex items-center gap-2 mb-6">
                  <MapPin class="w-5 h-5 text-cyan-400" />
                  <h3 class="text-lg text-white font-bold">가까운 도서관</h3>
                </div>

                <div class="space-y-4">
                  <div
                    v-for="library in nearbyLibraries.slice(0, 3)"
                    :key="library.id"
                    class="p-4 rounded-xl transition-all hover:bg-white/5 border border-white/5 group"
                    style="background: rgba(0, 0, 0, 0.2)"
                  >
                    <h4 class="text-white mb-2 font-medium">
                      {{ library.name }}
                    </h4>
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <Navigation class="w-4 h-4 text-cyan-400" />
                        <span class="text-cyan-400 text-sm">{{
                          library.distance
                        }}</span>
                      </div>
                      <button
                        class="px-4 py-1.5 rounded-lg text-white text-xs border border-white/30 bg-white/5 hover:bg-indigo-500/20 hover:border-indigo-500 hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all"
                      >
                        길찾기
                      </button>
                    </div>
                  </div>
                </div>

                <div class="mt-6 pt-6 border-t border-slate-700/50">
                  <p class="text-slate-400 text-xs text-center">
                    실시간 도서 재고 확인은<br />각 도서관에 문의하세요
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
/* React framer-motion 애니메이션을 CSS Keyframes로 구현 */

@keyframes pulse-ring {
  0% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.7;
  }
  50% {
    transform: translate(-50%, -50%) scale(1.8);
    opacity: 0.3;
  }
  100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.7;
  }
}

@keyframes pulse-ring-inner {
  0% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.6;
  }
  50% {
    transform: translate(-50%, -50%) scale(2.2);
    opacity: 0;
  }
  100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.6;
  }
}

.animate-pulse-ring {
  background: radial-gradient(
    circle,
    rgba(6, 182, 212, 0.6) 0%,
    rgba(6, 182, 212, 0.2) 40%,
    transparent 70%
  );
  filter: blur(8px);
  animation: pulse-ring 2.5s infinite ease-in-out;
}

.animate-pulse-ring-inner {
  background: rgba(6, 182, 212, 0.4);
  animation: pulse-ring-inner 2s infinite ease-in-out;
}

/* 스크롤바 커스텀 */
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}
</style>
