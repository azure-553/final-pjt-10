<script setup lang="ts">
import { ref } from "vue";
import { Star } from "lucide-vue-next";

const props = defineProps<{
  isSubmitting?: boolean;
}>();

const emit = defineEmits<{
  submit: [content: string, rating: number];
}>();

const newReviewContent = ref("");
const newReviewRating = ref(0);

const handleSubmit = () => {
  if (newReviewRating.value === 0 || !newReviewContent.value.trim()) {
    return;
  }
  emit("submit", newReviewContent.value, newReviewRating.value);
  newReviewContent.value = "";
  newReviewRating.value = 0;
};
</script>

<template>
  <div
    class="bg-[#1E293B]/80 backdrop-blur-md rounded-2xl p-6 mb-10 border border-white/10 shadow-lg"
  >
    <div class="mb-2 text-sm text-slate-400 font-medium">평점 선택</div>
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
        @click="handleSubmit"
        :disabled="isSubmitting"
        class="absolute bottom-3 right-3 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors disabled:opacity-50"
      >
        기록하기
      </button>
    </div>
  </div>
</template>

