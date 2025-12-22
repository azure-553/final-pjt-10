<script setup lang="ts">
import { useRouter, useRoute } from "vue-router";
import { Sparkles, ArrowRight } from "lucide-vue-next";

// Components
import MeshBackground from "@/components/design-system/MeshBackground.vue";
import AIInsightCard from "@/components/features/AIInsightCard.vue";

// Mock Data (실제 데이터 구조에 맞춰 확장 필요)
// 화면 예시를 위해 임시 데이터를 내부에 정의했습니다.
// 추후 mockData.ts에서 import 해서 사용하시면 됩니다.
const mockData = {
  query: "후회와 선택에 대한 철학적 통찰",
  response: `인생의 선택과 후회는 인간 존재의 본질적인 측면입니다. Matt Haig의 'The Midnight Library'는 무한한 가능성의 도서관을 통해 이 주제를 탐구합니다. 주인공 노라는 자신이 내린 다른 선택들이 이끌어낸 평행 우주를 경험하며, 궁극적으로 '완벽한 삶'이란 존재하지 않으며, 각각의 선택이 고유한 가치를 지닌다는 깨달음을 얻습니다.\n\n철학자 장 폴 사르트르는 '존재는 본질에 앞선다'고 말했듯이, 우리의 선택이 우리를 정의합니다. Viktor Frankl의 'Man's Search for Meaning'은 극한 상황에서도 의미를 찾는 인간의 능력을 보여주며, 선택의 자유가 인간 존엄성의 핵심임을 강조합니다.\n\n결국, 후회는 과거에 대한 집착이 아니라 현재의 선택을 더 깊이 성찰하게 만드는 도구가 될 수 있습니다.`,
  sources: [
    {
      id: 1,
      bookId: 1,
      title: "The Midnight Library",
      author: "Matt Haig",
      image:
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=200",
      pages: [42, 87, 156],
      excerpt:
        "완벽한 삶이란 존재하지 않으며, 각각의 선택이 고유한 가치를 지닌다",
      themeColor: "from-indigo-500 to-purple-600",
    },
    {
      id: 2,
      bookId: 101, // 예시 ID
      title: "Man's Search for Meaning",
      author: "Viktor Frankl",
      image:
        "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=200",
      pages: [104, 133],
      excerpt: "선택의 자유가 인간 존엄성의 핵심",
      themeColor: "from-blue-600 to-indigo-700",
    },
    {
      id: 3,
      bookId: 3,
      title: "The Song of Achilles",
      author: "Madeline Miller",
      image:
        "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=200",
      pages: [234],
      excerpt: "운명과 선택 사이의 긴장감을 통한 인간 본성의 탐구",
      themeColor: "from-slate-700 to-slate-900",
    },
  ],
  relatedQuestions: [
    "후회를 극복하는 구체적인 방법은?",
    "실존주의 철학의 핵심 개념",
    "의미 있는 삶을 위한 실천적 지혜",
    "선택의 패러독스와 현대인의 고민",
  ],
};

const router = useRouter();
const route = useRoute();

// Props 대신 Route Query나 State로 검색어를 받을 수 있습니다.
// 현재는 mockData를 사용합니다.

const handleSourceClick = (bookId: number) => {
  router.push(`/book/${bookId}`);
};

const handleQuestionClick = (question: string) => {
  console.log("Deep dive into:", question);
  // 재검색 로직 등을 여기에 추가
};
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
            class="mb-8 pt-16 animate-in fade-in slide-in-from-bottom-4 duration-700"
          >
            <div class="flex items-center gap-2 mb-2 text-cyan-400">
              <Sparkles class="w-5 h-5" />
              <span class="text-sm font-medium tracking-wide uppercase"
                >검색어</span
              >
            </div>
            <h1
              class="text-3xl md:text-4xl font-bold text-white tracking-tight"
            >
              {{ mockData.query }}
            </h1>
          </div>

          <AIInsightCard :response="mockData.response" />

          <div
            class="mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300"
          >
            <h3 class="text-2xl font-bold text-white mb-6 tracking-tight">
              인용된 출처
            </h3>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div
                v-for="(source, index) in mockData.sources"
                :key="source.id"
                @click="handleSourceClick(source.bookId)"
                class="group cursor-pointer rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
                :class="[
                  index === 0
                    ? 'border-2 border-[#C4B5FD]'
                    : 'border border-white/10',
                ]"
                :style="{ animationDelay: `${index * 100}ms` }"
              >
              <!-- 1번 배지 (선택사항) -->
              <div
                v-if="index === 0"
                class="absolute top-3 right-3 px-2 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center gap-1 shadow-lg z-20"
              >
                <span
                  class="text-[10px] font-bold text-white uppercase tracking-wider"
                  >#1</span
                >
              </div>

              <div
                class="p-4 bg-white/5 backdrop-blur-md relative overflow-hidden"
              >
                <div class="flex gap-6 relative z-10">
                  <div
                    class="w-12 h-16 rounded shadow-lg overflow-hidden flex-shrink-0"
                  >
                    <img
                      :src="source.image"
                      :alt="source.title"
                      class="w-full h-full object-cover"
                    />
                  </div>

                  <div class="flex-1 min-w-0">
                    <h4
                      class="text-white font-bold truncate group-hover:text-cyan-300 transition-colors"
                    >
                      {{ source.title }}
                    </h4>
                    <p class="text-slate-300 text-sm mb-1">
                      {{ source.author }}
                    </p>

                    <div class="flex items-center gap-1.5">
                      <span
                        class="text-[10px] font-bold text-cyan-400 uppercase tracking-wider"
                        >페이지:</span
                      >
                      <span class="text-xs text-white/80">{{
                        source.pages.join(", ")
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="p-4 bg-[#1E293B] border-t border-white/5 h-full">
                <p class="text-slate-300 text-sm leading-relaxed italic">
                  "{{ source.excerpt }}"
                </p>
              </div>
              </div>
            </div>
          </div>

          <div
            class="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500"
          >
            <h3 class="text-2xl font-bold text-white mb-6 tracking-tight">
              통찰을 더 깊게
            </h3>
            <div class="flex flex-wrap gap-3">
              <button
                v-for="(question, index) in mockData.relatedQuestions"
                :key="index"
                @click="handleQuestionClick(question)"
                class="px-5 py-3 rounded-xl text-slate-200 text-sm font-medium transition-all hover:text-white hover:-translate-y-0.5 active:scale-95"
                style="
                  background: rgba(255, 255, 255, 0.05);
                  backdrop-filter: blur(10px);
                  border: 1px solid rgba(255, 255, 255, 0.1);
                "
              >
                {{ question }}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
