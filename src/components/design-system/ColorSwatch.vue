<script setup lang="ts">
import { ref } from "vue";
import { Check, Copy } from "lucide-vue-next";

// Props 정의
defineProps<{
  name: string;
  color: string;
  usage: string;
}>();

const copied = ref(false);

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text);
  copied.value = true;
  setTimeout(() => (copied.value = false), 2000);
};
</script>

<template>
  <div class="relative group">
    <div
      class="w-full h-32 rounded-t-xl cursor-pointer relative overflow-hidden transition-transform group-hover:scale-[1.02]"
      :style="{ background: color }"
      @click="copyToClipboard(color)"
    >
      <div
        class="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <Check v-if="copied" class="text-white w-6 h-6" />
        <Copy v-else class="text-white w-6 h-6" />
      </div>
    </div>
    <div
      class="rounded-b-xl p-4 bg-white/5 backdrop-blur-md border border-white/10 border-t-0"
    >
      <h4 class="text-white mb-1 font-medium tracking-tight">{{ name }}</h4>
      <p class="text-sm text-cyan-400 mb-2 font-mono">{{ color }}</p>
      <p class="text-xs text-slate-400 tracking-tight">{{ usage }}</p>
    </div>
  </div>
</template>
