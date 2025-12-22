<script setup lang="ts">
// 로직 없음 (순수 렌더링용)
</script>

<template>
  <div class="fixed inset-0 overflow-hidden pointer-events-none">
    <div
      class="w-[100%] h-[90%] animate-[spin_40s_linear_infinite]"
      style="
        background: radial-gradient(
            circle at 30% 40%,
            rgba(99, 102, 241, 0.4) 0%,
            transparent 70%
          ),
          radial-gradient(
            circle at 70% 60%,
            rgba(6, 182, 212, 0.4) 0%,
            transparent 70%
          );
        filter: blur(60px);
        opacity: 0.7;
        box-shadow: 0 0 20px rgba(99, 102, 241, 0.3),
          0 0 40px rgba(99, 102, 241, 0.2),
          inset 0 0 20px rgba(99, 102, 241, 0.1);
      "
    >
      <div
        class="w-[100%] h-[90%] animate-[spin_40s_linear_infinite]"
        style="
          background: radial-gradient(
              circle at 30% 40%,
              rgba(99, 102, 241, 0.3) 0%,
              transparent 70%
            ),
            radial-gradient(
              circle at 70% 60%,
              rgba(6, 182, 212, 0.3) 0%,
              transparent 70%
            );
          filter: blur(80px);
          opacity: 0.6;
          box-shadow: 0 0 20px rgba(6, 182, 212, 0.3),
            0 0 40px rgba(6, 182, 212, 0.2),
            inset 0 0 20px rgba(6, 182, 212, 0.1);
        "
      ></div>
    </div>
  </div>
</template>
