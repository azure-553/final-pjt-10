<script setup lang="ts">
// 로직 없음 (순수 렌더링용)
</script>

<template>
  <div class="fixed inset-0 overflow-hidden pointer-events-none">
    <div
      class="absolute top-[20%] left-[20%] w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"
    ></div>
    <div
      class="absolute top-[60%] right-[20%] w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"
    ></div>
    <div
      class="absolute top-[40%] left-[45%] w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"
    ></div>
    <div class="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03]"></div>
  </div>
</template>
