<script setup lang="ts">
defineProps<{
  tag: string;
  size: string;
  weight: string;
  text: string;
}>();
</script>

<template>
  <div class="flex items-start gap-6 mb-6 last:mb-0">
    <div class="w-24 flex-shrink-0">
      <span class="text-xs text-cyan-400 font-mono">{{ tag }}</span>
    </div>
    <div class="flex-1">
      <div
        class="text-white mb-2 tracking-tight"
        :style="{ fontSize: size, fontWeight: weight }"
      >
        {{ text }}
      </div>
      <div class="text-xs text-slate-400 font-mono">
        Size: {{ size }} / Weight: {{ weight }}
      </div>
    </div>
  </div>
</template>
