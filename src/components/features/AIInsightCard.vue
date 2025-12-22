<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { Sparkles } from "lucide-vue-next";

const props = defineProps<{
  response: string;
}>();

const displayedText = ref("");
const isTypingComplete = ref(false);

const startTyping = () => {
  displayedText.value = "";
  isTypingComplete.value = false;
  let currentIndex = 0;
  const typingSpeed = 40; // 타이핑 속도 (ms)

  const typingInterval = setInterval(() => {
    if (currentIndex < props.response.length) {
      displayedText.value += props.response.charAt(currentIndex);
      currentIndex++;
    } else {
      isTypingComplete.value = true;
      clearInterval(typingInterval);
    }
  }, typingSpeed);
};

onMounted(() => {
  startTyping();
});

// 혹시 데이터가 늦게 로드되거나 변경될 경우를 대비
watch(
  () => props.response,
  () => {
    if (props.response) startTyping();
  }
);
</script>

<template>
  <div
    class="rounded-2xl p-6 md:p-8 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700"
    style="
      background: rgba(15, 23, 42, 0.7);
      backdrop-filter: blur(25px);
      border: 1px solid rgba(255, 255, 255, 0.1);
    "
  >
    <div class="flex items-center gap-3 mb-6">
      <div
        class="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20"
      >
        <Sparkles class="w-5 h-5 text-white" />
      </div>
      <h3 class="text-white text-xl font-bold tracking-tight">AI 통찰 분석</h3>
    </div>

    <div class="relative min-h-[120px]">
      <p
        class="text-slate-200 leading-relaxed whitespace-pre-wrap text-lg tracking-tight"
      >
        {{ displayedText }}
        <span
          v-if="!isTypingComplete"
          class="inline-block w-1 h-5 bg-cyan-400 ml-1 align-middle animate-pulse shadow-[0_0_10px_rgba(6,182,212,0.8)]"
        ></span>
      </p>
    </div>
  </div>
</template>
