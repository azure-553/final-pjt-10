<script setup lang="ts">
import { useRouter } from "vue-router";
import {
  Sparkles,
  Search,
  TrendingUp,
  Star,
  MessageSquare,
  Edit2,
  Share2,
  ArrowLeft,
} from "lucide-vue-next";

// 분리한 컴포넌트 Import
import MeshBackground from "@/components/design-system/MeshBackground.vue";
import ColorSwatch from "@/components/design-system/ColorSwatch.vue";
import TypographyExample from "@/components/design-system/TypographyExample.vue";

const router = useRouter();

const goBack = () => {
  router.back(); // 혹은 router.push('/') 로 홈으로 이동
};
</script>

<template>
  <div
    class="min-h-screen bg-[#0F172A] relative overflow-x-hidden font-sans text-slate-300"
  >
    <MeshBackground />

    <div class="relative z-10">
      <main class="pt-16 px-8 pb-16">
        <div class="max-w-7xl mx-auto">
          <button
            @click="goBack"
            class="group flex items-center gap-2 text-slate-300 hover:text-white mb-12 transition-colors animate-in slide-in-from-left-4 fade-in duration-500"
          >
            <ArrowLeft
              class="w-5 h-5 group-hover:-translate-x-1 transition-transform"
            />
            <span class="tracking-tight">대시보드로 돌아가기</span>
          </button>

          <div
            class="mb-16 text-center animate-in slide-in-from-bottom-8 fade-in duration-700"
          >
            <div class="flex items-center justify-center gap-3 mb-4">
              <div
                class="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20"
              >
                <Sparkles class="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 class="text-6xl font-bold text-white mb-4 tracking-tight">
              Th<span class="text-cyan-400">Read</span> Design System
            </h1>
            <p class="text-xl text-slate-300 max-w-3xl mx-auto tracking-tight">
              Deep Insight Night 테마를 기반으로 한 AI 도서 플랫폼의 디자인
              시스템입니다.<br />
              지적이고, 미래지향적이며, 깔끔한 Dark Mode 미학을 추구합니다.
            </p>
          </div>

          <section
            class="mb-20 animate-in slide-in-from-bottom-8 fade-in duration-700 delay-100"
          >
            <div class="mb-8">
              <h2 class="text-4xl font-bold text-white mb-3 tracking-tight">
                1. 컬러 팔레트
              </h2>
              <p class="text-slate-400 tracking-tight">
                ThRead의 시각적 정체성을 정의하는 핵심 색상입니다.
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <ColorSwatch
                name="Electric Indigo"
                color="#6366F1"
                usage="Primary color, 강조 요소"
              />
              <ColorSwatch
                name="Deep Cyan"
                color="#06B6D4"
                usage="Secondary color, 링크"
              />
              <ColorSwatch
                name="Deep Midnight Navy"
                color="#0F172A"
                usage="배경색, 다크 모드 베이스"
              />
              <ColorSwatch
                name="Glass Surface"
                color="rgba(255, 255, 255, 0.05)"
                usage="카드, 컨테이너 배경"
              />
            </div>
            <div
              class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6"
            >
              <ColorSwatch
                name="Muted Indigo"
                color="#312E81"
                usage="GitHub 스타일 헤더 배경"
              />
              <ColorSwatch
                name="Deep Navy"
                color="#1E293B"
                usage="GitHub 스타일 바디 배경"
              />
              <ColorSwatch
                name="Soft Slate"
                color="#CBD5E1"
                usage="본문 텍스트"
              />
              <ColorSwatch
                name="Soft Lavender"
                color="rgba(196, 181, 253, 0.2)"
                usage="미묘한 테두리"
              />
            </div>
          </section>

          <section
            class="mb-20 animate-in slide-in-from-bottom-8 fade-in duration-700 delay-200"
          >
            <div class="mb-8">
              <h2 class="text-4xl font-bold text-white mb-3 tracking-tight">
                2. 타이포그래피
              </h2>
              <p class="text-slate-400 tracking-tight">
                Pretendard 폰트를 사용하며, 모든 텍스트에 -2% letter-spacing을
                적용합니다.
              </p>
            </div>

            <div
              class="rounded-2xl p-8 bg-white/5 backdrop-blur-xl border border-white/10"
            >
              <TypographyExample
                tag="H1"
                size="3.75rem"
                weight="700"
                text="당신의 다음 통찰을 발견하세요"
              />
              <TypographyExample
                tag="H2"
                size="2.25rem"
                weight="600"
                text="지금, 독자들이 주목하는 실시간 통찰"
              />
              <TypographyExample
                tag="H3"
                size="1.5rem"
                weight="600"
                text="나만을 위한 맞춤형 책장"
              />
              <TypographyExample
                tag="Body"
                size="1rem"
                weight="400"
                text="AI가 도서 데이터를 분석하여 당신에게 필요한 구절과 통찰을 찾아줍니다."
              />
              <TypographyExample
                tag="Caption"
                size="0.875rem"
                weight="400"
                text="24권의 실마리 · 2024년 12월 22일"
              />
            </div>
          </section>

          <section
            class="mb-20 animate-in slide-in-from-bottom-8 fade-in duration-700 delay-300"
          >
            <div class="mb-8">
              <h2 class="text-4xl font-bold text-white mb-3 tracking-tight">
                3. UI 컴포넌트
              </h2>
              <p class="text-slate-400 tracking-tight">
                플랫폼 전반에서 사용되는 핵심 UI 컴포넌트입니다.
              </p>
            </div>

            <div class="mb-12">
              <h3 class="text-2xl text-white mb-4 tracking-tight">
                Standard Glassmorphism Card
              </h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div
                  class="group rounded-2xl p-6 bg-white/5 backdrop-blur-xl border border-white/10 transition-all hover:-translate-y-1 hover:bg-white/[0.07]"
                >
                  <div class="flex items-center gap-3 mb-4">
                    <TrendingUp class="w-6 h-6 text-indigo-400" />
                    <h4 class="text-white text-xl tracking-tight">
                      The Midnight Library
                    </h4>
                  </div>
                  <p class="text-slate-300 mb-4 tracking-tight">
                    인생의 모든 선택이 가치 있다는 메시지가 너무나 위로가
                    되었습니다.
                  </p>
                  <div class="flex items-center gap-2">
                    <Star class="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span class="text-white">4.8</span>
                  </div>
                </div>

                <div
                  class="group rounded-2xl p-6 bg-white/5 backdrop-blur-xl border-2 border-[#C4B5FD] transition-all hover:-translate-y-1"
                >
                  <div class="flex items-center gap-3 mb-4">
                    <Sparkles class="w-6 h-6 text-cyan-400" />
                    <h4 class="text-white text-xl tracking-tight">
                      Popular Book Card
                    </h4>
                  </div>
                  <p class="text-slate-300 mb-4 tracking-tight">
                    인기 도서는 Soft Lavender 테두리(2px)를 사용합니다.
                  </p>
                  <div
                    class="px-3 py-1 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 inline-flex items-center gap-1"
                  >
                    <TrendingUp class="w-3 h-3 text-white" />
                    <span class="text-xs text-white font-medium">Popular</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="mb-12">
              <h3 class="text-2xl text-white mb-4 tracking-tight">
                GitHub-style Comment Box
              </h3>
              <div
                class="max-w-2xl rounded-xl border border-indigo-500/10 overflow-hidden"
              >
                <div
                  class="px-4 py-3 bg-[#312E81] border-b border-indigo-500/10 flex items-center gap-3"
                >
                  <div
                    class="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white text-sm font-bold"
                  >
                    김
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <span class="text-white font-medium">김지은</span>
                    <span class="text-slate-400">·</span>
                    <span class="text-slate-400">2시간 전</span>
                  </div>
                </div>
                <div class="px-4 py-4 bg-[#1E293B]">
                  <p class="text-slate-300 leading-relaxed mb-3 tracking-tight">
                    이 책을 읽고 나서 제 인생관이 완전히 바뀌었어요. 특히
                    '완벽한 삶은 없다'는 메시지가 큰 울림을 주었습니다.
                  </p>
                  <div class="flex items-center gap-2">
                    <button
                      class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-400/10 border border-cyan-400/30 hover:bg-cyan-400/20 transition-colors"
                    >
                      <Edit2 class="w-3.5 h-3.5 text-cyan-400" />
                      <span class="text-xs text-cyan-400">수정</span>
                    </button>
                    <button
                      class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-400/10 border border-cyan-400/30 hover:bg-cyan-400/20 transition-colors"
                    >
                      <Share2 class="w-3.5 h-3.5 text-cyan-400" />
                      <span class="text-xs text-cyan-400">공유</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 class="text-2xl text-white mb-4 tracking-tight">Buttons</h3>
              <div class="flex flex-wrap items-center gap-4">
                <button
                  class="px-8 py-3 rounded-xl text-white bg-gradient-to-r from-indigo-500 to-cyan-500 shadow-lg shadow-indigo-500/25 hover:scale-105 active:scale-95 transition-all font-medium tracking-tight"
                >
                  Primary Button
                </button>
                <button
                  class="px-6 py-3 rounded-xl text-white bg-gradient-to-r from-cyan-500 to-indigo-600 shadow-lg flex items-center gap-2 hover:scale-105 active:scale-95 transition-all font-medium tracking-tight"
                >
                  <Search class="w-5 h-5" />
                  <span>AI 검색</span>
                </button>
                <button
                  class="px-8 py-3 rounded-xl text-white bg-white/5 border border-white/20 backdrop-blur-md hover:bg-white/10 active:scale-95 transition-all tracking-tight"
                >
                  Ghost Button
                </button>
                <button
                  class="w-12 h-12 rounded-full flex items-center justify-center bg-white/10 border border-white/10 backdrop-blur-md hover:bg-white/20 hover:scale-110 active:scale-90 transition-all"
                >
                  <MessageSquare class="w-5 h-5 text-white" />
                </button>
                <button
                  class="px-6 py-3 rounded-xl text-white bg-[#06B6D4] hover:bg-cyan-400 active:scale-95 transition-all font-medium tracking-tight shadow-lg shadow-cyan-500/20"
                >
                  Deep Cyan CTA
                </button>
              </div>
            </div>
          </section>

          <section
            class="animate-in slide-in-from-bottom-8 fade-in duration-700 delay-500"
          >
            <div class="mb-8">
              <h2 class="text-4xl font-bold text-white mb-3 tracking-tight">
                4. 비주얼 무드
              </h2>
              <p class="text-slate-400 tracking-tight">
                Deep Insight Night: 어둡고, 지적이며, 미래지향적이고, 깔끔한
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div
                class="rounded-2xl p-8 bg-white/5 backdrop-blur-xl border border-white/10 h-full"
              >
                <h3 class="text-xl text-white mb-4 tracking-tight">
                  디자인 원칙
                </h3>
                <ul class="space-y-3 text-slate-300">
                  <li class="flex items-start gap-3">
                    <div
                      class="w-2 h-2 rounded-full bg-indigo-400 mt-2 flex-shrink-0"
                    />
                    <span
                      ><strong class="text-white">Dark Mode First:</strong> 깊은
                      네이비 배경으로 눈의 피로 최소화</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <div
                      class="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0"
                    />
                    <span
                      ><strong class="text-white">Glassmorphism:</strong>
                      투명도와 블러 효과로 깊이감 연출</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <div
                      class="w-2 h-2 rounded-full bg-purple-400 mt-2 flex-shrink-0"
                    />
                    <span
                      ><strong class="text-white">Intelligent UI:</strong>
                      지적이고 세련된 인터페이스</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <div
                      class="w-2 h-2 rounded-full bg-pink-400 mt-2 flex-shrink-0"
                    />
                    <span
                      ><strong class="text-white">Future-forward:</strong> AI와
                      기술의 미래적 이미지</span
                    >
                  </li>
                </ul>
              </div>
              <div
                class="rounded-2xl p-8 bg-white/5 backdrop-blur-xl border border-white/10 relative overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <h3 class="text-xl text-white mb-4 tracking-tight">
                    Animated Mesh Gradient
                  </h3>
                  <p class="text-slate-300 mb-6 tracking-tight">
                    배경에는 Electric Indigo와 Deep Cyan의 radial-gradient가
                    20초 주기로 회전하며 애니메이션됩니다.
                  </p>
                </div>

                <div
                  class="relative h-48 w-full rounded-xl overflow-hidden bg-black/20 border border-white/5 flex items-center justify-center"
                >
                  <div
                    class="w-[100%] h-[90%] animate-[spin_20s_linear_infinite]"
                    style="
                      background: radial-gradient(
                          circle at 30% 40%,
                          #6366f1 0%,
                          transparent 70%
                        ),
                        radial-gradient(
                          circle at 70% 60%,
                          #06b6d4 0%,
                          transparent 70%
                        );
                    "
                  ></div>

                  <div
                    class="absolute inset-0 bg-white/5 backdrop-blur-[1px] z-10 pointer-events-none"
                  ></div>
                </div>
              </div>
            </div>

            <div
              class="rounded-2xl p-8 bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 backdrop-blur-xl border border-white/10"
            >
              <h3 class="text-xl text-white mb-4 tracking-tight">
                한국어 UX Writing
              </h3>
              <p class="text-slate-300 mb-6 tracking-tight">
                ThRead는 완전한 한국어 로컬라이제이션을 제공하며, 문학적이고
                지적인 톤을 유지합니다.
              </p>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="p-4 rounded-xl bg-black/20 border border-white/5">
                  <p class="text-sm text-cyan-400 mb-1">카테고리</p>
                  <p class="text-white tracking-tight">미래를 그리는 상상력</p>
                </div>
                <div class="p-4 rounded-xl bg-black/20 border border-white/5">
                  <p class="text-sm text-cyan-400 mb-1">북카운트</p>
                  <p class="text-white tracking-tight">24권의 실마리</p>
                </div>
                <div class="p-4 rounded-xl bg-black/20 border border-white/5">
                  <p class="text-sm text-cyan-400 mb-1">섹션 타이틀</p>
                  <p class="text-white tracking-tight">
                    나만을 위한 맞춤형 책장
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  </div>
</template>
