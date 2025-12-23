<script setup lang="ts">
import { ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  ArrowLeft,
  Star,
  MessageSquare,
  SendHorizontal,
} from "lucide-vue-next";

// Components
import MeshBackground from "@/components/design-system/MeshBackground.vue";

// Data Import
import { popularBooks, bookDetails, mockComments } from "@/data/mockData";
import type { BookDetail } from "@/types";

// --- Logic ---
const route = useRoute();
const router = useRouter();
const bookId = Number(route.params.id);

// 1. 현재 책 정보 (popularBooks에서 검색)
const book = computed(
  () => popularBooks.find((b) => b.id === bookId) || popularBooks[0]
);

// 2. 책 상세 정보 (bookDetails에서 ID로 조회)
// 타입 안전성을 위해 optional chaining과 fallback 처리
const details = computed<BookDetail | undefined>(() => {
  return bookDetails[bookId] || bookDetails[1]; // 데이터가 없으면 1번 예시 데이터 표시
});

// 댓글 입력 상태 관리
const commentText = ref("");
const isCommentFocused = ref(false);

const goBack = () => router.back();

const addToLibrary = () => {
  alert(`'${book.value?.title}' 도서가 보관함에 추가되었습니다.`);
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
          <button
            @click="goBack"
            class="flex items-center gap-2 text-slate-300 hover:text-white mb-8 transition-colors group animate-in fade-in slide-in-from-left-4 duration-500"
            style="letter-spacing: -0.02em"
          >
            <ArrowLeft
              class="w-5 h-5 group-hover:-translate-x-1 transition-transform"
            />
            <span>목록으로 돌아가기</span>
          </button>

          <div
            class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700"
          >
            <div class="md:col-span-1">
              <div
                class="relative rounded-xl overflow-hidden aspect-[2/3] shadow-2xl shadow-black/50"
              >
                <img
                  :src="book?.cover"
                  :alt="book?.title"
                  class="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div class="md:col-span-2 flex flex-col justify-center">
              <h1
                class="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight"
                style="letter-spacing: -0.02em"
              >
                {{ book?.title }}
              </h1>
              <p class="text-xl text-slate-300 mb-6">{{ book?.author }}</p>

              <div class="flex items-center gap-6 mb-8 text-slate-300">
                <div class="flex items-center gap-2">
                  <Star class="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span class="text-white text-lg font-medium">{{
                    book?.rating
                  }}</span>
                </div>

                <template v-if="details">
                  <div class="h-4 w-[1px] bg-slate-600"></div>
                  <div
                    class="flex flex-wrap gap-4 md:gap-6 text-sm md:text-base"
                  >
                    <div v-if="details.genre">
                      <span class="text-slate-400 mr-2">장르:</span>
                      <span class="text-white">{{ details.genre }}</span>
                    </div>
                    <div v-if="details.pages">
                      <span class="text-white">{{ details.pages }} 페이지</span>
                    </div>
                    <div v-if="details.published || details.publishedYear">
                      <span class="text-white"
                        >{{
                          details.published || details.publishedYear
                        }}
                        출판</span
                      >
                    </div>
                  </div>
                </template>
              </div>

              <div>
                <button
                  @click="addToLibrary"
                  class="px-8 py-3 rounded-xl text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 transition-all shadow-lg hover:shadow-cyan-500/25 active:scale-95 font-medium"
                  style="letter-spacing: -0.02em"
                >
                  도서관에 추가
                </button>
              </div>
            </div>
          </div>

          <div
            v-if="details"
            class="rounded-2xl p-8 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100"
            style="
              background: rgba(255, 255, 255, 0.05);
              backdrop-filter: blur(20px);
              border: 1px solid rgba(255, 255, 255, 0.1);
            "
          >
            <h2
              class="text-2xl font-bold text-white mb-4"
              style="letter-spacing: -0.02em"
            >
              책 소개
            </h2>
            <p
              class="text-slate-300 leading-relaxed text-lg"
              style="color: #cbd5e1; letter-spacing: -0.02em"
            >
              {{ details.description }}
            </p>
          </div>

          <div
            v-if="details && details.reviews && details.reviews.length > 0"
            class="rounded-2xl p-8 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200"
            style="
              background: rgba(255, 255, 255, 0.05);
              backdrop-filter: blur(20px);
              border: 1px solid rgba(255, 255, 255, 0.1);
            "
          >
            <h2
              class="text-2xl font-bold text-white mb-6"
              style="letter-spacing: -0.02em"
            >
              독자 리뷰
            </h2>
            <div class="space-y-6">
              <div
                v-for="(review, index) in details.reviews"
                :key="review.id"
                class="pb-6 border-b border-white/10 last:border-0 last:pb-0"
              >
                <div class="flex items-center justify-between mb-3">
                  <div class="flex items-center gap-3">
                    <div
                      class="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white font-bold"
                    >
                      {{ review.author[0] }}
                    </div>
                    <div>
                      <p class="text-white font-medium">{{ review.author }}</p>
                      <p class="text-sm text-slate-400">{{ review.date }}</p>
                    </div>
                  </div>
                  <div class="flex gap-0.5">
                    <Star
                      v-for="i in 5"
                      :key="i"
                      class="w-4 h-4"
                      :class="
                        i <= review.rating
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-slate-600'
                      "
                    />
                  </div>
                </div>
                <p
                  class="text-slate-300 leading-relaxed"
                  style="color: #cbd5e1; letter-spacing: -0.02em"
                >
                  {{ review.content }}
                </p>
              </div>
            </div>
          </div>

          <div
            class="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300"
          >
            <div class="flex items-center gap-3 mb-6">
              <MessageSquare class="w-6 h-6 text-indigo-400" />
              <h2
                class="text-2xl font-bold text-white"
                style="letter-spacing: -0.02em"
              >
                커뮤니티 토론
                <span class="text-slate-500 font-normal"
                  >({{ mockComments.length }})</span
                >
              </h2>
            </div>

            <div class="mb-8 rounded-xl overflow-hidden transition-colors">
              <div
                class="px-4 py-3 flex items-center gap-2"
                style="
                  background: #312e81;
                  border: 1px solid rgba(99, 102, 241, 0.1);
                  border-bottom: none;
                "
              >
                <div
                  class="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-sm font-bold"
                >
                  A
                </div>
                <span
                  class="text-white text-sm font-medium"
                  style="letter-spacing: -0.02em"
                  >새로운 댓글 작성</span
                >
              </div>

              <div
                class="p-4"
                style="
                  background: #1e293b;
                  border: 1px solid rgba(99, 102, 241, 0.1);
                  border-top: none;
                "
              >
                <textarea
                  v-model="commentText"
                  @focus="isCommentFocused = true"
                  @blur="isCommentFocused = false"
                  placeholder="이 책에 대한 당신의 생각을 공유해주세요..."
                  class="w-full bg-transparent text-white placeholder:text-slate-500 outline-none resize-none min-h-[100px] mb-4 transition-all"
                  :style="{
                    letterSpacing: '-0.02em',
                    border: isCommentFocused
                      ? '1px solid #06B6D4'
                      : '1px solid transparent',
                    borderRadius: '0.5rem',
                    padding: '0.75rem',
                  }"
                ></textarea>
                <div class="flex justify-end">
                  <button
                    class="px-6 py-2 rounded-xl text-white flex items-center gap-2 bg-[#06B6D4] hover:bg-[#0891B2] transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    :disabled="!commentText.trim()"
                    style="letter-spacing: -0.02em"
                  >
                    <SendHorizontal class="w-4 h-4" />
                    <span>댓글 작성</span>
                  </button>
                </div>
              </div>
            </div>

            <div class="space-y-4">
              <div
                v-for="comment in mockComments"
                :key="comment.id"
                class="rounded-xl overflow-hidden"
              >
                <div
                  class="px-4 py-3 border-b border-indigo-500/20"
                  style="
                    background: #312e81;
                    border: 1px solid rgba(99, 102, 241, 0.1);
                    border-bottom: none;
                  "
                >
                  <div class="flex items-center gap-3">
                    <div
                      class="w-8 h-8 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-sm font-bold shadow-sm"
                      :class="comment.userAvatar || comment.avatar"
                    >
                      {{ (comment.userName || comment.author || "?")[0] }}
                    </div>
                    <div class="flex items-center gap-2 text-sm">
                      <span
                        class="text-white font-medium"
                        style="letter-spacing: -0.02em"
                      >
                        {{ comment.userName || comment.author }}
                      </span>
                      <span class="text-slate-400">·</span>
                      <span class="text-slate-400">
                        {{ comment.timestamp || comment.date }}
                      </span>
                    </div>
                  </div>
                </div>
                <div
                  class="p-4"
                  style="
                    background: #1e293b;
                    border: 1px solid rgba(99, 102, 241, 0.1);
                    border-top: none;
                  "
                >
                  <p
                    class="text-slate-300 leading-relaxed"
                    style="color: #cbd5e1; letter-spacing: -0.02em"
                  >
                    {{ comment.text || comment.content }}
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
