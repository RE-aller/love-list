import { createRouter, createWebHashHistory } from 'vue-router'
import App from '../App.vue'

// 景点页面
import Shazhichuan from '../views/Shazhichuan.vue'
import Jiaxiulou from '../views/Jiaxiulou.vue'
import Shuangzita from '../views/Shuangzita.vue'
import Dongshansi from '../views/Dongshansi.vue'
import Yelanggu from '../views/Yelanggu.vue'
import Qingyanguzhen from '../views/Qingyanguzhen.vue'
import Huaxixuedi from '../views/Huaxixuedi.vue'

const routes = [
  { path: '/', component: App },
  { path: '/shazhichuan', component: Shazhichuan },
  { path: '/jiaxiulou', component: Jiaxiulou },
  { path: '/shuangzita', component: Shuangzita },
  { path: '/dongshansi', component: Dongshansi },
  { path: '/yelanggu', component: Yelanggu },
  { path: '/qingyanguzhen', component: Qingyanguzhen },
  { path: '/huaxixuedi', component: Huaxixuedi },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router