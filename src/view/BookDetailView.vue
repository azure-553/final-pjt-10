<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  ArrowLeft,
  Star,
  MessageSquare,
  SendHorizontal,
  BookOpen,
  Calendar,
  Tag,
} from "lucide-vue-next";

import MeshBackground from "@/components/design-system/MeshBackground.vue";

import { fetchBookDetail } from "@/api/books";
import type { BookDetail } from "@/types";

const route = useRoute();
const router = useRouter();

// URL 파라미터에서 ISBN 가져오기
const isbn = route.params.id as string;

const book = ref<BookDetail | null>(null);
const isLoading = ref(true);
const error = ref<string | null>(null);

// 댓글 상태 (아직 API 없음 - UI만 유지)
const commentText = ref("");
const isCommentFocused = ref(false);

const loadBookDetail = async () => {
  try {
    isLoading.value = true;
    error.value = null;

    // API 호출
    const data = await fetchBookDetail(isbn);
    book.value = data;
  } catch (err: any) {
    console.error(err);
    error.value = "도서 정보를 불러오는데 실패했습니다.";
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  loadBookDetail();
});

const goBack = () => router.back();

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
          <button
            @click="goBack"
            class="flex items-center gap-2 text-slate-300 hover:text-white mb-8 transition-colors group"
          >
            <ArrowLeft
              class="w-5 h-5 group-hover:-translate-x-1 transition-transform"
            />
            <span>돌아가기</span>
          </button>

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
              @click="loadBookDetail"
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
              class="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200"
            >
              <div class="flex items-center gap-3 mb-6">
                <MessageSquare class="w-6 h-6 text-indigo-400" />
                <h2 class="text-2xl font-bold text-white">
                  커뮤니티 토론
                  <span class="text-slate-500 font-normal"
                    >({{ book.comment_count }})</span
                  >
                </h2>
              </div>

              <div
                class="mb-8 rounded-xl overflow-hidden transition-colors border border-indigo-500/20"
              >
                <div
                  class="bg-[#312E81] px-4 py-3 flex items-center gap-2 border-b border-indigo-500/20"
                >
                  <div
                    class="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-sm font-bold"
                  >
                    U
                  </div>
                  <span class="text-white text-sm font-medium"
                    >새로운 댓글 작성</span
                  >
                </div>
                <div class="bg-[#1E293B] p-4">
                  <textarea
                    v-model="commentText"
                    @focus="isCommentFocused = true"
                    @blur="isCommentFocused = false"
                    placeholder="이 책에 대한 생각을 남겨주세요..."
                    class="w-full bg-transparent text-white placeholder:text-slate-500 outline-none resize-none min-h-[100px] mb-4 transition-all"
                    :style="{
                      border: isCommentFocused
                        ? '1px solid #06B6D4'
                        : '1px solid transparent',
                      borderRadius: '0.5rem',
                      padding: '0.75rem',
                    }"
                  ></textarea>
                  <div class="flex justify-end">
                    <button
                      class="px-6 py-2 rounded-xl text-white flex items-center gap-2 bg-[#06B6D4] hover:bg-[#0891B2] transition-all shadow-lg active:scale-95 disabled:opacity-50"
                      :disabled="!commentText.trim()"
                    >
                      <SendHorizontal class="w-4 h-4" />
                      <span>댓글 작성</span>
                    </button>
                  </div>
                </div>
              </div>

              <div
                v-if="book.comment_count === 0"
                class="text-center py-10 text-slate-500 bg-white/5 rounded-xl border border-white/5"
              >
                아직 작성된 토론이 없습니다. 첫 번째 의견을 남겨보세요!
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
