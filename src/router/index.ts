import { createRouter, createWebHistory } from "vue-router";

const Layout = () => import("../components/Layout.vue");
const Index = () => import("../pages/Index.vue");
const Dashboard = () => import("../pages/Dashboard.vue");
const Projects = () => import("../pages/Projects.vue");
const Tasks = () => import("../pages/Tasks.vue");
const Reports = () => import("../pages/Reports.vue");
const Calendar = () => import("../pages/Calendar.vue");
const Login = () => import("../pages/Login.vue");
const NotFound = () => import("../pages/NotFound.vue");

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/login", name: "login", component: Login },
    {
      path: "/",
      component: Layout,
      children: [
        { path: "", name: "home", component: Index },
        { path: "dashboard", name: "dashboard", component: Dashboard },
        { path: "projects", name: "projects", component: Projects },
        { path: "tasks", name: "tasks", component: Tasks },
        { path: "reports", name: "reports", component: Reports },
        { path: "calendar", name: "calendar", component: Calendar }
      ]
    },
    { path: "/:pathMatch(.*)*", name: "not-found", component: NotFound }
  ]
});

export default router;