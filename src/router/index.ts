import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";
import HomeView from "@/view/HomeView.vue";
import DesignSystemView from "@/view/DesignSystemView.vue";
import AISearchResultView from "@/view/AISearchResultView.vue";
import GeneralSearchResultView from "@/view/GeneralSearchResultView.vue";
import BookDetailView from "@/view/BookDetailView.vue";
import MyPageView from "@/view/MyPageView.vue";
import AuthView from "@/view/AuthView.vue";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/design-system",
    name: "design-system",
    component: DesignSystemView,
  },
  {
    path: "/ai-search-result",
    name: "ai-search-result",
    component: AISearchResultView,
  },
  {
    path: "/search",
    name: "general-search",
    component: GeneralSearchResultView,
  },
  {
    path: "/book/:id",
    name: "book-detail",
    component: BookDetailView,
  },
  {
    path: "/mypage",
    name: "mypage",
    component: MyPageView,
  },
  {
    path: "/auth",
    name: "auth",
    component: AuthView,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
