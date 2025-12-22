import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";
import HomeView from "@/view/HomeView.vue";
import AboutView from "@/view/AboutView.vue";
import DesignSystemView from "@/view/DesignSystemView.vue";
import AISearchResultView from "@/view/AISearchResultView.vue";
import BookDetailView from "@/view/BookDetailView.vue";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/about",
    name: "about",
    component: AboutView,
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
    path: "/book-detail/:id",
    name: "book-detail",
    component: BookDetailView,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
