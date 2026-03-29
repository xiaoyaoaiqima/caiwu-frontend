import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import App from "./App.vue";
import "./style.css";
import axios from "axios";

const axiosInstance = axios.create({
  // baseURL: "http://127.0.0.1:5000",
    baseURL: "http://123.56.228.135:5000"
});
// 创建路由
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      redirect: "/login", // 添加重定向，直接导向登录页
    },
    {
      path: "/login",
      name: "loginView",
      component: () => import("./loginView.vue"), // 假设你有一个登录组件
    },
    {
      path: "/infoView",
      name: "infoView",
      props: (route) => ({ token: route.query.token }),
      component: () => import("./infoView.vue"),
    },
    {
      path: "/selectView",
      name: "selectView",
      component: () => import("./selectView.vue"),
    },
    {
      path: "/insert",
      name: "insertView",
      component: () => import("./insertView.vue"),
      meta: { requiresAuth: true }, // 标记需要验证
    },
    {
      path: "/table",
      name: "tableView",
      component: () => import("./tableView.vue"),
      meta: { requiresAuth: true }, // 标记需要验证
    },
  ],
});
// 添加全局前置守卫
router.beforeEach((to, from, next) => {
  // 检查该路由是否需要登录权限
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    const isLoggedIn = sessionStorage.getItem("token");

    if (!isLoggedIn) {
      // 未登录，则重定向到登录页
      next({ name: "loginView" });
    } else {
      // 已登录，允许访问
      next();
    }
  } else {
    // 不需要权限的路由，直接进入
    next();
  }
});

export { router, axiosInstance };
createApp(App).use(router).mount("#app");
