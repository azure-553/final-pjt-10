import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";
import HomeView from "@/view/HomeView.vue";
import AboutView from "@/view/AboutView.vue";
import DesignSystemView from "@/view/DesignSystemView.vue";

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
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
