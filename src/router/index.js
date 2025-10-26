import { createRouter, createWebHistory } from 'vue-router'
import RegisterComponent from "@/app/modules/authentication/components/Register.component.vue";
import longinComponent from "@/app/modules/authentication/components/longin.component.vue";

const routes = [
  {path:"/", redirect: "/select-role"},
  {path: '/login', component: longinComponent },
  {path: '/register', component: RegisterComponent },

];

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router;
