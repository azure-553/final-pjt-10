<script setup lang="ts">
import MeshBackground from "@/components/design-system/MeshBackground.vue";
</script>

<template>
  <div class="min-h-screen bg-[#0F172A] relative overflow-x-hidden font-sans">
    <MeshBackground />

    <div class="relative z-10">
      <main class="pt-32 px-8 pb-16">
        <div class="max-w-7xl mx-auto">
          <div
            class="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000"
          >
            <h2 class="text-5xl font-bold text-white mb-4 tracking-tight">
              당신의 다음
              <span
                class="block mt-2 bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent"
              >
                통찰을 발견하세요
              </span>
            </h2>
            <p class="text-slate-300 text-lg tracking-tight">
              AI가 당신의 취향을 분석해 딱 맞는 실마리를 찾아드려요
            </p>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
