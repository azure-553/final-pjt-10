<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { BookOpen, MapPin, Navigation } from "lucide-vue-next";

import MeshBackground from "@/components/design-system/MeshBackground.vue";
import LibraryMap from "@/components/features/LibraryMap.vue";
import ReviewItem from "@/components/features/ReviewItem.vue";
import ReviewForm from "@/components/features/ReviewForm.vue";
import RelatedBooksSection from "@/components/features/RelatedBooksSection.vue";

import { useAuthStore } from "@/stores/auth";
import {
  fetchBookDetail,
  fetchReviews,
  createReview,
  fetchComments,
  fetchNearbyLibraries,
  fetchRelatedBooks,
} from "@/api/books";

import type { BookDetail, Review, Library, RelatedBook } from "@/types";

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

const isbn = route.params.id as string;

const book = ref<BookDetail | null>(null);
const reviews = ref<Review[]>([]);
const relatedBooks = ref<RelatedBook[]>([]);

const isLoading = ref(true);
const error = ref<string | null>(null);

const isSubmitting = ref(false);

const nearbyLibraries = ref<Library[]>([]);
const isLoadingLibraries = ref(false);
const highlightedLibraryId = ref<number | null>(null);
const libraryMapRef = ref<InstanceType<typeof LibraryMap> | null>(null);

const handleLocationUpdate = async (location: { lat: number; lng: number }) => {
  try {
    isLoadingLibraries.value = true;
    nearbyLibraries.value = await fetchNearbyLibraries({
      lat: location.lat,
      lng: location.lng,
      radius: 10,
    });
  } catch (err) {
    console.error("도서관 데이터 로드 실패:", err);
  } finally {
    isLoadingLibraries.value = false;
  }
};

const handleLibraryHover = (id: number | null) => {
  highlightedLibraryId.value = id;
};

const handleLibraryClick = (id: number) => {
  highlightedLibraryId.value = id;
};

const onSidebarLibraryHover = (id: number | null) => {
  highlightedLibraryId.value = id;
};

const onSidebarLibraryClick = (id: number) => {
  highlightedLibraryId.value = id;
  libraryMapRef.value?.focusLibrary(id);
};

const goToBookDetail = (targetIsbn: string) => {
  router.push(`/book/${targetIsbn}`);
};

const loadData = async () => {
  const currentIsbn = route.params.id as string;

  try {
    isLoading.value = true;

    // 1. 책 정보와 리뷰 목록 조회
    const [bookData, reviewsData] = await Promise.all([
      fetchBookDetail(currentIsbn),
      fetchReviews({ book: currentIsbn }),
    ]);

    book.value = bookData;
    reviews.value = reviewsData;

    // [추가] 2. 연관 도서 데이터 로드 (책 정보가 있을 때만)
    if (bookData && bookData.isbn13) {
      try {
        const relatedData = await fetchRelatedBooks(bookData.isbn13);
        relatedBooks.value = relatedData || [];
      } catch (err) {
        console.error("연관 도서 로드 실패:", err);
      }
    }

    // 3. 각 리뷰의 댓글 데이터 병렬 로드 (Eager Loading)
    if (reviews.value.length > 0) {
      await Promise.all(
        reviews.value.map(async (review) => {
          try {
            const comments = await fetchComments(review.id);
            review.comments = comments as unknown as Review["comments"];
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

// 라우트 변경 감지 (다른 책 클릭 시 데이터 갱신)
watch(
  () => route.params.id,
  () => {
    window.scrollTo(0, 0);
    loadData();
  }
);

onMounted(() => {
  loadData();
});

// [리뷰 작성]
const submitReview = async (content: string, rating: number) => {
  if (!authStore.isAuthenticated) {
    alert("로그인이 필요한 서비스입니다.");
    router.push("/auth");
    return;
  }
  if (rating === 0) {
    alert("평점을 선택해주세요.");
    return;
  }
  if (!content.trim()) {
    alert("내용을 입력해주세요.");
    return;
  }

  try {
    isSubmitting.value = true;
    const newReview = await createReview({
      book: isbn,
      content: content,
      rating: rating,
    });

    newReview.comments = [];
    reviews.value.unshift(newReview);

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

const addToLibrary = () => alert("준비 중인 기능입니다.");
</script>

<template>
  <div
    class="min-h-screen bg-[#0F172A] relative overflow-x-hidden font-sans pb-20"
  >
    <MeshBackground />

    <div class="relative z-10">
      <main class="pt-32 px-4 md:px-8">
        <div class="max-w-4xl mx-auto">
          <div v-if="isLoading" class="animate-pulse">
            <!-- 책 정보 헤더 Skeleton -->
            <div class="flex flex-col md:flex-row gap-8 mb-12">
              <!-- 커버 이미지 Skeleton -->
              <div
                class="w-full md:w-48 aspect-[2/3] flex-shrink-0 rounded-xl bg-slate-700/50 border border-white/10"
              />
              <!-- 텍스트 정보 Skeleton -->
              <div class="flex-1 py-2 space-y-4">
                <div class="h-4 w-20 bg-slate-700/50 rounded" />
                <div class="h-8 w-3/4 bg-slate-700/50 rounded" />
                <div class="h-8 w-1/2 bg-slate-700/50 rounded" />
                <div class="h-5 w-32 bg-slate-700/50 rounded" />
                <div class="flex gap-3 mt-4">
                  <div class="h-10 w-28 bg-slate-700/50 rounded-lg" />
                  <div class="h-10 w-24 bg-slate-700/50 rounded-lg" />
                </div>
              </div>
            </div>

            <!-- 책 소개 Skeleton -->
            <div
              class="bg-white/5 rounded-2xl p-6 mb-12 border border-white/10"
            >
              <div class="h-5 w-24 bg-slate-700/50 rounded mb-4" />
              <div class="space-y-3">
                <div class="h-4 w-full bg-slate-700/50 rounded" />
                <div class="h-4 w-full bg-slate-700/50 rounded" />
                <div class="h-4 w-2/3 bg-slate-700/50 rounded" />
              </div>
            </div>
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

            <RelatedBooksSection
              :related-books="relatedBooks"
              @book-click="goToBookDetail"
            />

            <ReviewForm :is-submitting="isSubmitting" @submit="submitReview" />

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
                  <ReviewItem
                    v-for="review in reviews"
                    :key="review.id"
                    :review="review"
                    :current-user="authStore.user || undefined"
                    @comment-added="
                      (reviewId, comment) => {
                        const review = reviews.find((r) => r.id === reviewId);
                        if (review) {
                          if (!review.comments) review.comments = [];
                          review.comments.push(comment);
                        }
                      }
                    "
                    @comment-updated="
                      (reviewId, comment) => {
                        const review = reviews.find((r) => r.id === reviewId);
                        if (review && review.comments) {
                          const index = review.comments.findIndex(
                            (c) => c.id === comment.id
                          );
                          if (index !== -1) {
                            review.comments[index] = comment;
                          }
                        }
                      }
                    "
                    @comment-deleted="
                      (reviewId, commentId) => {
                        const review = reviews.find((r) => r.id === reviewId);
                        if (review && review.comments) {
                          const index = review.comments.findIndex(
                            (c) => c.id === commentId
                          );
                          if (index !== -1) {
                            review.comments.splice(index, 1);
                          }
                        }
                      }
                    "
                    @review-updated="
                      (updatedReview) => {
                        const index = reviews.findIndex(
                          (r) => r.id === updatedReview.id
                        );
                        if (index !== -1) {
                          reviews[index] = updatedReview;
                        }
                      }
                    "
                    @review-deleted="
                      (reviewId) => {
                        const index = reviews.findIndex(
                          (r) => r.id === reviewId
                        );
                        if (index !== -1) {
                          reviews.splice(index, 1);
                        }
                      }
                    "
                    @review-liked="
                      (reviewId, isLiked, likeCount) => {
                        const review = reviews.find((r) => r.id === reviewId);
                        if (review) {
                          review.is_liked = isLiked;
                          review.like_count = likeCount;
                        }
                      }
                    "
                  />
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

          <div
            class="mt-16 animate-in fade-in slide-in-from-bottom-8 duration-1000"
          >
            <h2 class="text-2xl font-bold text-white mb-8 tracking-tight">
              이 책을 만날 수 있는 가까운 도서관
            </h2>

            <div
              class="relative h-[400px] rounded-[20px] overflow-hidden border border-white/10 shadow-2xl"
            >
              <LibraryMap
                ref="libraryMapRef"
                :libraries="nearbyLibraries"
                :highlighted-id="highlightedLibraryId"
                class="absolute inset-0"
                @location-update="handleLocationUpdate"
                @library-hover="handleLibraryHover"
                @library-click="handleLibraryClick"
              />

              <div
                class="absolute right-4 top-4 bottom-4 w-64 rounded-xl p-4 overflow-y-auto custom-scrollbar border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] animate-in slide-in-from-right-4 duration-700 delay-300 z-10"
                style="
                  background: rgba(255, 255, 255, 0.05);
                  backdrop-filter: blur(15px);
                "
              >
                <div class="flex items-center gap-2 mb-4">
                  <MapPin class="w-4 h-4 text-cyan-400" />
                  <h3 class="text-sm text-white font-bold">가까운 도서관</h3>
                </div>

                <div class="space-y-3">
                  <div
                    v-for="(library, index) in nearbyLibraries.slice(0, 3)"
                    :key="library.id"
                    class="p-3 rounded-lg transition-all border cursor-pointer"
                    :class="[
                      highlightedLibraryId === library.id
                        ? 'bg-slate-600/50 border-slate-300/60'
                        : 'bg-black/20 border-white/5 hover:bg-white/5',
                    ]"
                    @mouseenter="onSidebarLibraryHover(library.id)"
                    @mouseleave="onSidebarLibraryHover(null)"
                    @click="onSidebarLibraryClick(library.id)"
                  >
                    <div class="flex items-center gap-2 mb-1.5">
                      <span
                        class="w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center"
                        :class="[
                          highlightedLibraryId === library.id
                            ? 'bg-white text-slate-900 ring-2 ring-white/50'
                            : 'bg-indigo-600 text-white',
                        ]"
                      >
                        {{ index + 1 }}
                      </span>
                      <h4
                        class="font-medium text-sm flex-1 truncate transition-colors"
                        :class="[
                          highlightedLibraryId === library.id
                            ? 'text-white font-semibold'
                            : 'text-white',
                        ]"
                      >
                        {{ library.name }}
                      </h4>
                    </div>
                    <div class="flex items-center justify-between pl-7">
                      <div class="flex items-center gap-1.5">
                        <Navigation class="w-3.5 h-3.5 text-cyan-400" />
                        <span class="text-cyan-400 text-xs">{{
                          library.distance
                        }}</span>
                      </div>
                      <button
                        class="px-3 py-1 rounded-md text-white text-xs border border-white/30 bg-white/5 hover:bg-indigo-500/20 hover:border-indigo-500 transition-all"
                        @click.stop
                      >
                        길찾기
                      </button>
                    </div>
                  </div>
                </div>

                <div class="mt-4 pt-4 border-t border-slate-700/50">
                  <p class="text-slate-400 text-[10px] text-center">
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
/* 기존 스타일 유지 */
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
