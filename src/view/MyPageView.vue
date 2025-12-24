<script setup lang="ts">
import { useRouter } from "vue-router";
import { ArrowLeft, Edit2, Heart, MessageSquare } from "lucide-vue-next";

import MeshBackground from "@/components/design-system/MeshBackground.vue";
import { useAuthStore } from "@/stores/auth";
import { onMounted } from "vue";

const userThreads = [
  {
    id: 1,
    title: "인생의 의미를 찾는 여정",
    content:
      "Viktor Frankl의 'Man's Search for Meaning'을 읽고 나서, 삶의 의미는 외부가 아닌 우리 내면에서 찾아야 한다는 것을 깨달았습니다. 극한 상황에서도 의미를 발견한 저자의 경험이 깊은 울림을 주었어요.",
    date: "2024년 12월 20일",
    bookTitle: "Man's Search for Meaning",
    likes: 24,
    comments: 8,
  },
  {
    id: 2,
    title: "무한한 가능성의 도서관",
    content:
      "Matt Haig의 'The Midnight Library'는 제 인생관을 완전히 바꾼 책입니다. 각각의 선택이 새로운 우주를 만든다는 개념이 정말 신선했어요. 완벽한 삶이란 없다는 메시지가 위로가 되었습니다.",
    date: "2024년 12월 18일",
    bookTitle: "The Midnight Library",
    likes: 42,
    comments: 15,
  },
  {
    id: 3,
    title: "작은 습관의 놀라운 힘",
    content:
      "James Clear의 'Atomic Habits'를 통해 1%의 개선이 얼마나 큰 변화를 만드는지 배웠습니다. 습관 형성의 과학적 원리를 이해하니 실천이 훨씬 쉬워졌어요. 강력 추천합니다!",
    date: "2024년 12월 15일",
    bookTitle: "Atomic Habits",
    likes: 56,
    comments: 22,
  },
  {
    id: 4,
    title: "그리스 신화의 현대적 재해석",
    content:
      "Madeline Miller의 'The Song of Achilles'는 고전 신화에 인간적 감성을 더한 걸작입니다. 운명과 선택, 사랑과 우정에 대한 깊이 있는 탐구가 인상적이었습니다.",
    date: "2024년 12월 12일",
    bookTitle: "The Song of Achilles",
    likes: 31,
    comments: 11,
  },
];

const router = useRouter();
const authStore = useAuthStore();

onMounted(() => {
  authStore.fetchCurrentUser();
});

const goBack = () => router.back();
</script>

<template>
  <div
    class="min-h-screen bg-[#0F172A] relative overflow-x-hidden font-sans pb-20"
  >
    <MeshBackground />

    <div class="relative z-10">
      <main class="pt-32 px-4 md:px-8">
        <div class="max-w-5xl mx-auto">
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
            <h2 class="text-2xl font-bold text-white mb-6 tracking-tight">
              내가 작성한 쓰레드
            </h2>

            <div class="space-y-4">
              <div
                v-for="(thread, index) in userThreads"
                :key="thread.id"
                class="group cursor-pointer rounded-xl overflow-hidden transition-transform hover:-translate-y-1"
              >
                <div
                  class="px-6 py-4 bg-[#312E81] border border-indigo-500/20 border-b-0"
                >
                  <div class="flex justify-between items-center">
                    <div>
                      <h3
                        class="text-white text-lg font-bold mb-1 group-hover:text-cyan-400 transition-colors"
                      >
                        {{ thread.title }}
                      </h3>
                      <span class="text-sm text-slate-400"
                        >{{ thread.bookTitle }} · {{ thread.date }}</span
                      >
                    </div>
                    <div class="flex gap-4 text-slate-300">
                      <span class="flex items-center gap-1"
                        ><Heart class="w-4 h-4 text-pink-400" />
                        {{ thread.likes }}</span
                      >
                      <span class="flex items-center gap-1"
                        ><MessageSquare class="w-4 h-4 text-cyan-400" />
                        {{ thread.comments }}</span
                      >
                    </div>
                  </div>
                </div>
                <div
                  class="px-6 py-4 bg-[#1E293B] border border-indigo-500/20 border-t-0"
                >
                  <p class="text-slate-300">{{ thread.content }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
