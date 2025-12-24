<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  Star,
  BookOpen,
  Calendar,
  Tag,
} from "lucide-vue-next";

import MeshBackground from "@/components/design-system/MeshBackground.vue";

import { useAuthStore } from "@/stores/auth";
import { fetchBookDetail, fetchReviews, createReview } from "@/api/books";
import type { BookDetail, Review } from "@/types";

const route = useRoute();

const authStore = useAuthStore();
// URL 파라미터에서 ISBN 가져오기
const isbn = route.params.id as string;

const book = ref<BookDetail | null>(null);
const isLoading = ref(true);
const error = ref<string | null>(null);

// 댓글 상태 (아직 API 없음 - UI만 유지)
const commentText = ref("");
const isCommentFocused = ref(false);

const reviews = ref<Review[]>([]);
const newReviewContent = ref("");
const newReviewRating = ref(0);

const loadData = async () => {
  try {
    isLoading.value = true;
    // 책 정보와 리뷰 목록을 병렬로 호출
    const [bookData, reviewsData] = await Promise.all([
      fetchBookDetail(isbn),
      fetchReviews({ book: isbn }),
    ]);

    book.value = bookData;
    reviews.value = reviewsData;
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

// 리뷰 작성
const submitReview = async () => {
  if (!authStore.isAuthenticated) {
    alert("로그인이 필요한 서비스입니다.");
    return;
  }
  if (newReviewRating.value === 0) {
    alert("평점을 선택해주세요.");
    return;
  }

  try {
    const newReview = await createReview({
      book: isbn,
      content: newReviewContent.value,
      rating: newReviewRating.value,
    });

    // 목록 갱신 (맨 앞에 추가)
    reviews.value.unshift(newReview);

    // 폼 초기화
    newReviewContent.value = "";
    newReviewRating.value = 0;
    alert("리뷰가 등록되었습니다.");
  } catch (err) {
    console.error(err);
    alert("리뷰 등록에 실패했습니다.");
  }
};

// 날짜 포맷팅 헬퍼
const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString();
};

const addToLibrary = () => {
  alert("도서관 담기 기능은 준비 중입니다.");
};
</script>

<template>
  <div
    class="min-h-screen bg-[#0F172A] relative overflow-x-hidden font-sans pb-20"
  >
    <MeshBackground />

    <div class="relative z-10">
      <main class="pt-32 px-4 md:px-8">
        <div class="max-w-6xl mx-auto">
          <div
            v-if="isLoading"
            class="animate-pulse flex flex-col md:flex-row gap-8"
          >
            <div
              class="w-full md:w-1/3 aspect-[2/3] bg-white/5 rounded-xl"
            ></div>
            <div class="w-full md:w-2/3 space-y-4">
              <div class="h-10 bg-white/5 rounded w-3/4"></div>
              <div class="h-6 bg-white/5 rounded w-1/2"></div>
              <div class="h-32 bg-white/5 rounded w-full mt-8"></div>
            </div>
          </div>

          <div v-else-if="error" class="text-center py-20 text-slate-400">
            <p>{{ error }}</p>
            <button
              @click="loadData"
              class="mt-4 text-cyan-400 hover:underline"
            >
              다시 시도
            </button>
          </div>

          <div v-else-if="book">
            <div
              class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700"
            >
              <div class="md:col-span-1">
                <div
                  class="relative rounded-xl overflow-hidden aspect-[2/3] shadow-2xl shadow-black/50 border border-white/10"
                >
                  <img
                    :src="book.cover"
                    :alt="book.title"
                    class="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div class="md:col-span-2 flex flex-col justify-center">
                <div class="mb-2">
                  <span class="text-cyan-400 text-sm font-medium">{{
                    book.category_name
                  }}</span>
                </div>
                <h1
                  class="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight leading-tight"
                >
                  {{ book.title }}
                </h1>
                <p class="text-xl text-slate-300 mb-6">{{ book.author }}</p>

                <div class="flex flex-wrap gap-4 mb-8 text-slate-300 text-sm">
                  <div
                    class="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10"
                  >
                    <BookOpen class="w-4 h-4 text-indigo-400" />
                    <span>{{ book.publisher }}</span>
                  </div>
                  <div
                    class="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10"
                  >
                    <Calendar class="w-4 h-4 text-indigo-400" />
                    <span>{{ book.pub_date }}</span>
                  </div>
                  <div
                    class="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10"
                  >
                    <Star class="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span>평점 {{ book.customer_review_rank }} / 10</span>
                  </div>
                </div>

                <div class="flex flex-wrap gap-2 mb-8">
                  <span
                    v-for="tag in book.tags"
                    :key="tag"
                    class="text-xs px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1"
                  >
                    <Tag class="w-3 h-3" /> {{ tag }}
                  </span>
                </div>

                <div class="flex gap-3">
                  <button
                    @click="addToLibrary"
                    class="px-8 py-3 rounded-xl text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 transition-all shadow-lg font-medium"
                  >
                    도서관에 추가
                  </button>
                  <a
                    :href="book.link"
                    target="_blank"
                    class="px-6 py-3 rounded-xl text-slate-300 border border-white/20 hover:bg-white/5 transition-colors"
                  >
                    구매 링크
                  </a>
                </div>
              </div>
            </div>

            <div
              class="rounded-2xl p-8 mb-12 bg-white/5 backdrop-blur-md border border-white/10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100"
            >
              <h2 class="text-2xl font-bold text-white mb-4">책 소개</h2>
              <p
                class="text-slate-300 leading-relaxed text-lg whitespace-pre-line"
              >
                {{ book.description }}
              </p>
            </div>

            <div
              class="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200"
            >
              <h2 class="text-2xl font-bold text-white mb-6">독자 리뷰</h2>

              <div
                class="bg-[#1E293B] rounded-2xl p-6 mb-8 border border-white/10"
              >
                <div class="flex gap-1 mb-4">
                  <button
                    v-for="star in 5"
                    :key="star"
                    @click="newReviewRating = star * 2"
                    class="transition-transform hover:scale-110"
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
                  <span class="ml-2 text-sm text-slate-400">
                    {{ newReviewRating }}점
                  </span>
                </div>

                <textarea
                  v-model="newReviewContent"
                  placeholder="이 책에 대한 당신만의 통찰(리뷰)을 들려주세요."
                  class="w-full bg-[#0F172A] rounded-xl p-4 text-white placeholder:text-slate-500 outline-none border border-white/5 focus:border-cyan-500/50 transition-colors min-h-[100px] mb-4"
                ></textarea>

                <div class="flex justify-end">
                  <button
                    @click="submitReview"
                    class="px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors"
                  >
                    기록하기
                  </button>
                </div>
              </div>

              <div class="space-y-4">
                <div
                  v-for="review in reviews"
                  :key="review.id"
                  class="bg-white/5 rounded-2xl p-6 border border-white/5"
                >
                  <div class="flex justify-between items-start mb-3">
                    <div class="flex items-center gap-3">
                      <div
                        class="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white font-bold"
                      >
                        {{ review.author_name[0] }}
                      </div>
                      <div>
                        <div class="text-white font-medium">
                          {{ review.author_name }}
                        </div>
                        <div class="text-xs text-slate-400">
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
                          n <= review.rating
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-slate-700'
                        "
                      />
                    </div>
                  </div>

                  <p class="text-slate-300 leading-relaxed">
                    {{ review.content }}
                  </p>

                  <div
                    class="mt-4 flex items-center gap-2 text-sm text-slate-500"
                  >
                    <Heart
                      class="w-4 h-4"
                      :class="
                        review.is_liked ? 'text-pink-500 fill-pink-500' : ''
                      "
                    />
                    <span>{{ review.like_count }}명이 공감함</span>
                  </div>
                </div>

                <div
                  v-if="reviews.length === 0"
                  class="text-center py-8 text-slate-500"
                >
                  아직 작성된 리뷰가 없습니다. 첫 번째 기록을 남겨보세요.
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
