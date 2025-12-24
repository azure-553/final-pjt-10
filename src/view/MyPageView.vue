<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import {
  Edit2,
  Heart,
  MessageSquare,
  Star,
  CornerDownRight,
  BookOpen,
} from "lucide-vue-next";

import MeshBackground from "@/components/design-system/MeshBackground.vue";
import { useAuthStore } from "@/stores/auth";
import { fetchReviews, fetchComments, fetchBookDetail } from "@/api/books";
import type { Review, Comment } from "@/types";

const router = useRouter();
const authStore = useAuthStore();

// State
const myReviews = ref<Review[]>([]);
const isLoading = ref(true);

const bookTitles = ref<Record<string, string>>({});

// [데이터 로드]
const loadMyData = async () => {
  if (!authStore.user?.id) return;

  try {
    isLoading.value = true;

    const reviewsData = await fetchReviews({ user: authStore.user.id });
    myReviews.value = reviewsData;

    await Promise.all(
      myReviews.value.map(async (review) => {
        try {
          if (!bookTitles.value[review.book]) {
            const bookInfo = await fetchBookDetail(review.book);
            bookTitles.value[review.book] = bookInfo.title;
          }

          const comments = await fetchComments(review.id);
          review.comments = comments as unknown as Comment[];
        } catch (err) {
          console.error(`데이터 로드 실패 (Review: ${review.id})`, err);
        }
      })
    );
  } catch (err) {
    console.error("내 정보 로드 실패", err);
  } finally {
    isLoading.value = false;
  }
};

onMounted(async () => {
  if (!authStore.user) {
    await authStore.fetchCurrentUser();
  }
  loadMyData();
});

const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString();

const goToBookDetail = (isbn: string) => {
  router.push(`/book/${isbn}`);
};
</script>

<template>
  <div
    class="min-h-screen bg-[#0F172A] relative overflow-x-hidden font-sans pb-20"
  >
    <MeshBackground />

    <div class="relative z-10">
      <main class="pt-32 px-4 md:px-8">
        <div class="max-w-5xl mx-auto">

          <div
            class="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700"
          >
            <div
              class="rounded-2xl p-8"
              style="
                background: rgba(255, 255, 255, 0.05);
                backdrop-filter: blur(20px);
                border: 1px solid rgba(255, 255, 255, 0.1);
              "
            >
              <div class="flex items-center gap-6">
                <div
                  class="w-32 h-32 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-4xl font-bold flex-shrink-0 shadow-lg"
                >
                  {{ authStore.user?.username?.[0] || "U" }}
                </div>

                <div class="flex-1">
                  <h1 class="text-3xl text-white mb-2 font-bold tracking-tight">
                    {{ authStore.user?.username || "GUEST" }}
                  </h1>
                  <p class="text-slate-400 mb-4 tracking-tight">
                    {{ authStore.user?.email || "로그인이 필요합니다" }}
                  </p>
                  <button
                    class="px-4 py-2 rounded-xl text-white flex items-center gap-2 transition-all hover:bg-white/20 active:scale-95 border border-white/20"
                  >
                    <Edit2 class="w-4 h-4" />
                    <span>정보 수정</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            class="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200"
          >
            <h2
              class="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-2"
            >
              내가 작성한 기록
              <span
                class="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-sm font-normal"
              >
                {{ myReviews.length }}
              </span>
            </h2>

            <div v-if="isLoading" class="space-y-6">
              <div
                v-for="n in 2"
                :key="n"
                class="rounded-2xl p-6 bg-white/5 border border-white/5 animate-pulse"
              >
                <div class="flex justify-between mb-4">
                  <div class="space-y-2">
                    <div class="h-5 w-48 bg-slate-700 rounded"></div>
                    <div class="h-3 w-24 bg-slate-700 rounded"></div>
                  </div>
                  <div class="flex gap-1">
                    <div
                      v-for="i in 5"
                      :key="i"
                      class="w-4 h-4 bg-slate-700 rounded-full"
                    ></div>
                  </div>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="h-4 w-full bg-slate-700 rounded"></div>
                  <div class="h-4 w-3/4 bg-slate-700 rounded"></div>
                </div>
                <div class="h-8 w-full bg-slate-800 rounded mt-4"></div>
              </div>
            </div>

            <div v-else-if="myReviews.length > 0" class="space-y-6">
              <div
                v-for="review in myReviews"
                :key="review.id"
                class="rounded-2xl overflow-hidden shadow-lg transition-all hover:-translate-y-1 group"
              >
                <div
                  class="p-6 bg-[#312E81] border border-indigo-500/20 cursor-pointer"
                  @click="goToBookDetail(review.book)"
                >
                  <div class="flex justify-between items-start mb-4">
                    <div>
                      <div
                        class="flex items-center gap-2 mb-1 group-hover/text"
                      >
                        <BookOpen class="w-4 h-4 text-cyan-400 flex-shrink-0" />
                        <span
                          class="text-white font-bold text-lg hover:underline decoration-cyan-400 decoration-2 underline-offset-4 line-clamp-1"
                        >
                          {{
                            bookTitles[review.book] || "도서 정보 로딩 중..."
                          }}
                        </span>
                      </div>
                      <span class="text-xs text-indigo-200">{{
                        formatDate(review.created_at)
                      }}</span>
                    </div>

                    <div class="flex gap-0.5 flex-shrink-0">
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
                    class="text-indigo-50 leading-relaxed mb-4 whitespace-pre-wrap line-clamp-3"
                  >
                    {{ review.content }}
                  </p>

                  <div
                    class="flex items-center gap-4 pt-4 border-t border-indigo-400/20"
                  >
                    <div
                      class="flex items-center gap-1.5 text-xs font-medium text-indigo-200"
                    >
                      <Heart
                        class="w-4 h-4"
                        :class="
                          review.is_liked ? 'fill-pink-400 text-pink-400' : ''
                        "
                      />
                      {{ review.like_count }}
                    </div>
                    <div
                      class="flex items-center gap-1.5 text-xs font-medium text-indigo-200"
                    >
                      <MessageSquare class="w-4 h-4" />
                      댓글 {{ review.comments ? review.comments.length : 0 }}
                    </div>
                  </div>
                </div>

                <div
                  v-if="review.comments && review.comments.length > 0"
                  class="bg-[#1E293B] border-t border-white/5 p-4 border-x border-b border-indigo-500/10 rounded-b-2xl"
                >
                  <div class="space-y-3">
                    <div
                      v-for="comment in review.comments"
                      :key="comment.id"
                      class="flex gap-3"
                    >
                      <CornerDownRight
                        class="w-4 h-4 text-slate-500 mt-1 flex-shrink-0"
                      />
                      <div class="bg-white/5 rounded-lg p-3 w-full">
                        <div class="flex justify-between items-center mb-1">
                          <span class="text-sm font-bold text-slate-200">{{
                            comment.author_name
                          }}</span>
                          <span class="text-xs text-slate-500">{{
                            formatDate(comment.created_at)
                          }}</span>
                        </div>
                        <p class="text-sm text-slate-300">
                          {{ comment.content }}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              v-else
              class="text-center py-20 bg-white/5 rounded-2xl border border-white/5"
            >
              <div class="flex justify-center mb-4">
                <div
                  class="w-16 h-16 rounded-full bg-slate-700/50 flex items-center justify-center"
                >
                  <Edit2 class="w-8 h-8 text-slate-500" />
                </div>
              </div>
              <h3 class="text-xl font-bold text-white mb-2">
                작성한 기록이 없습니다
              </h3>
              <p class="text-slate-400 mb-6">
                읽은 책에 대한 감상을 남겨보세요.
              </p>
              <button
                @click="router.push('/')"
                class="px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors"
              >
                책 찾아보기
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
