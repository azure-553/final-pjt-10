<script setup lang="ts">
const props = defineProps<{
  tag: string;
}>();

const emit = defineEmits<{
  (e: "remove", tag: string): void;
}>();
</script>

<template>
  <div
    class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/50 text-[#6366F1] text-sm font-medium"
  >
    <span>#{{ tag }}</span>
    <button
      @click="emit('remove', tag)"
      class="w-4 h-4 rounded-full hover:bg-[#6366F1]/30 transition-colors flex items-center justify-center"
    >
      <span class="text-xs">×</span>
    </button>
  </div>
</template>
