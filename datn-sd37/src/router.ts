import { createRouter, createWebHistory } from "vue-router";
// Đảm bảo đường dẫn import đúng với vị trí file của bạn
import Home from "./components/Home.vue";
import AppleIphoneProtectors from "./components/glass protector/AppleIphoneProtectors.vue";
import SamsungGalaxyProtectors from "./components/glass protector/SamsungGalaxyProtectors.vue";
import GooglePixelProtectors from "./components/glass protector/GooglePixelProtectors.vue";
import ShopAllProtectors from "./components/glass protector/ShopAllProtectors.vue";

import IphonePrivacyProtectors from "./components/private glass protector/IphonePrivacyProtectors.vue";
import SamsungPrivacyProtectors from "./components/private glass protector/SamsungPrivacyProtectors.vue";
import ShopAllPrivacyProtectors from "./components/private glass protector/ShopAllPrivacyProtectors.vue";
import ProductDetail from "./components/views/ProductDetail.vue";
import Checkout from "./components/views/Checkout.vue";
import Cartpage from "./components/views/Cartpage.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/iphone-protectors",
    name: "IphoneProtectors",
    component: AppleIphoneProtectors,
  },
  {
    path: "/samsung-protectors",
    name: "samsung",
    component: SamsungGalaxyProtectors,
  },
  {
    path: '/pixel-protectors',
    name: 'pixel',
    component: GooglePixelProtectors
  },
  {
    path: '/shop-all',
    name: 'shop-all',
    component: ShopAllProtectors
  },

  { path: '/iphone-privacy-protectors',
    name: 'iphone-privacy',
    component: IphonePrivacyProtectors 
  },
  { path: '/samsung-privacy-protectors',
    name: 'samsung-privacy',
    component: SamsungPrivacyProtectors 
  },
  {path: '/shop-all-privacy-protectors',
    name: 'shop-all-privacy',
    component: ShopAllPrivacyProtectors,
  },
  {
    path: "/product/:id",
    name: "product-detail",
    component: ProductDetail
  },
  {
    path: "/checkout",
    name: "checkout",
    component: Checkout,
  },
  {
    path: "/cart",
    name: "cart",
    component: Cartpage,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
