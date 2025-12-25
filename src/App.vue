<script setup lang="ts">
import { useTitle } from "@vueuse/core";
import { watch, onMounted, onUnmounted, ref, computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import GlassNavBar from "@/components/layout/GlassNavBar.vue";

const router = useRouter();
const route = useRoute();

// AuthView 페이지에서는 NavBar를 숨김
const showNavBar = computed(() => route.path !== "/auth");

// 이벤트 핸들러 정의
const handleProfileClick = () => {
  console.log("Profile clicked");
  // 추후 마이페이지 이동 로직 추가
};

const handleMyPageClick = () => {
  router.push("/my-page");
};

const handleDesignSystemClick = () => {
  router.push("/design-system");
};

const title = useTitle("ThRead | 당신의 감정을 읽는 AI 서재");

const isHidden = useDocumentVisibility();

function useDocumentVisibility() {
  const hidden = ref(document.hidden);
  const onVisibilityChange = () => (hidden.value = document.hidden);
  onMounted(() =>
    document.addEventListener("visibilitychange", onVisibilityChange)
  );
  onUnmounted(() =>
    document.removeEventListener("visibilitychange", onVisibilityChange)
  );
  return hidden;
}

watch(isHidden, (hidden) => {
  if (hidden) {
    title.value = "ThRead | 🥺 아직 읽지 않은 도서가 있어요";
  } else {
    title.value = "ThRead | 당신의 감정을 읽는 AI 서재";
  }
});
</script>

<template>
  <GlassNavBar
    v-if="showNavBar"
    @profile-click="handleProfileClick"
    @my-page-click="handleMyPageClick"
    @design-system-click="handleDesignSystemClick"
  />
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
nav {
  padding: 30px;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
  text-decoration: none;
  margin: 0 10px;
}

nav a.router-link-exact-active {
  color: #42b983; /* 현재 활성화된 링크 색상 */
}
</style>
