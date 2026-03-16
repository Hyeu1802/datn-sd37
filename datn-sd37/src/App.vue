<template>
  <div id="app" class="app-background">
    <Navbar v-if="$route.name !== 'checkout'" />

    <router-view v-slot="{ Component, route }">
      <transition name="fade-black" mode="out-in">
        <div :key="route.path" class="page-content">
          <component :is="Component" />
        </div>
      </transition>
    </router-view>

    <transition name="fade-slide">
      <button 
        v-if="showScrollTop" 
        @click="scrollToTop" 
        class="btn btn-dark scroll-to-top-btn shadow-lg"
      >
        <i class="bi bi-arrow-up"></i>
      </button>
    </transition>

    <Teleport to="body">
      <div class="offcanvas offcanvas-end border-0 shadow" tabindex="-1" id="globalCartSidebar" style="width: 400px; font-family: 'Inter', sans-serif; z-index: 1055;">
        
        <div class="offcanvas-header border-bottom pb-3 pt-4 px-4 align-items-center">
          <h4 class="offcanvas-title fw-bold text-dark d-flex align-items-center m-0">
            Giỏ hàng của bạn <span class="bg-dark text-white rounded-circle ms-2 d-flex justify-content-center align-items-center" style="width: 22px; height: 22px; font-size: 0.8rem;">{{ cartItemCount }}</span>
          </h4>
          <button type="button" class="btn-close text-reset shadow-none" data-bs-dismiss="offcanvas"></button>
        </div>

        <div class="offcanvas-body px-4 pt-4 d-flex flex-column">
          <div class="text-center mb-4 pb-3 border-bottom">
            <p class="small fw-medium text-dark mb-2">Đạt mục tiêu & nhận phần thưởng</p>
            <div class="d-flex justify-content-between px-3 mb-1" style="font-size: 0.75rem;">
              <span class="text-muted">Còn ${{ Math.max(0, 41 - cartTotal).toFixed(2) }} nữa</span>
              <span class="text-muted">Còn ${{ Math.max(0, 71 - cartTotal).toFixed(2) }} nữa</span>
            </div>
            <div class="position-relative w-100 bg-light rounded-pill mb-2 mx-auto" style="height: 6px;">
              <div class="position-absolute top-0 start-0 h-100 rounded-pill" style="background-color: #78a9a0; transition: width 0.3s ease;" :style="{ width: progressPercentage + '%' }"></div>
              <div class="position-absolute top-50 translate-middle rounded-circle d-flex justify-content-center align-items-center" style="left: 50%; width: 16px; height: 16px; background-color: #78a9a0;"><i class="bi bi-star-fill text-white" style="font-size: 8px;"></i></div>
              <div class="position-absolute top-50 translate-middle rounded-circle d-flex justify-content-center align-items-center" style="left: 100%; width: 16px; height: 16px; background-color: #78a9a0;"><i class="bi bi-star-fill text-white" style="font-size: 8px;"></i></div>
            </div>
            <div class="d-flex justify-content-between px-3" style="font-size: 0.75rem;">
              <span class="fw-medium text-dark">Tặng Cáp Sạc</span><span class="fw-medium text-dark">Tặng Củ Sạc</span>
            </div>
          </div>

          <div v-if="cart.length === 0" class="flex-grow-1">
            <h5 class="fw-bold mb-3 text-dark text-center">Giỏ hàng của bạn đang trống.</h5>
            <p class="text-secondary mb-4 text-center" style="font-size: 0.95rem;">Bạn chưa biết chọn gì?<br>Hãy tham khảo các bộ sưu tập sau:</p>
            <a href="#" class="d-flex justify-content-between align-items-center rounded-3 p-3 mb-2 text-decoration-none custom-empty-btn">
              <div class="d-flex align-items-center gap-3">
                <img src="https://via.placeholder.com/50x100/e9ecef/000000?text=Thin" style="height: 40px; object-fit: contain;">
                <span class="fw-bold text-dark">Ốp Lưng Siêu Mỏng</span>
              </div>
              <i class="bi bi-arrow-up-right text-dark"></i>
            </a>
            <a href="#" class="d-flex justify-content-between align-items-center rounded-3 p-3 mb-2 text-decoration-none custom-empty-btn">
              <div class="d-flex align-items-center gap-3">
                <img src="https://via.placeholder.com/50x100/e9ecef/000000?text=Mag" style="height: 40px; object-fit: contain;">
                <span class="fw-bold text-dark">Ốp Lưng Từ Tính</span>
              </div>
              <i class="bi bi-arrow-up-right text-dark"></i>
            </a>
          </div>

          <div v-else class="flex-grow-1 overflow-y-auto overflow-x-hidden pe-2">
            <div v-for="item in cart" :key="item.id" class="d-flex mb-4">
              <div class="flex-shrink-0" style="width: 80px; height: 100px;">
                <div class="bg-light rounded p-2 h-100 d-flex justify-content-center align-items-center" style="background-color: #f1f1f1 !important;">
                  <img :src="item.img1" class="img-fluid mix-blend-multiply" style="max-height: 100%;">
                </div>
              </div>
              <div class="flex-grow-1 ms-3 d-flex flex-column">
                <div class="d-flex justify-content-between align-items-start mb-1">
                  <h6 class="fw-medium text-dark pe-2 mb-0 lh-sm" style="font-size: 0.95rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">{{ item.title }}</h6>
                  <button class="btn btn-link text-dark p-0 shadow-none text-decoration-none lh-1 mt-1 close-cart-item-btn" @click="removeFromCart(item.id)"><i class="bi bi-x fs-5"></i></button>
                </div>
                <div class="fw-bold mb-2 text-dark">${{ item.price.toFixed(2) }}</div>
                <div class="mt-auto">
                  <div class="d-flex align-items-center justify-content-between border border-dark-subtle rounded-pill px-2 py-1" style="width: 90px; font-size: 0.9rem;">
                    <i class="bi bi-dash cursor-pointer" @click="updateCartQuantity(item.id, -1)"></i>
                    <span class="fw-medium text-dark">{{ item.cartQuantity }}</span>
                    <i class="bi bi-plus cursor-pointer" @click="updateCartQuantity(item.id, 1)"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div v-if="cart.length > 0" class="border-top pt-3 mt-auto bg-white">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <h5 class="fw-bold text-dark m-0">Tổng tạm tính</h5>
              <h5 class="fw-bold text-dark m-0">${{ cartTotal.toFixed(2) }} USD</h5>
            </div>
            <p class="small text-secondary mb-3" style="font-size: 0.8rem;">Thuế và <a href="#" class="text-dark text-decoration-underline">Phí vận chuyển</a> được tính khi thanh toán</p>
            <div class="d-flex gap-2">
              <button @click="goToCart" class="btn btn-light border-dark-subtle fw-bold flex-grow-1 rounded-1 py-2">Xem Giỏ Hàng</button>
              <button @click="goToCheckout" class="btn btn-dark fw-bold flex-grow-1 rounded-1 py-2">Thanh Toán</button>
            </div>
          </div>
        </div>

      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import Navbar from './components/views/Navbar.vue'
import { useRouter } from 'vue-router'
import { cart, cartItemCount, cartTotal, progressPercentage, updateCartQuantity, removeFromCart } from '@/store'

const router = useRouter()

// --- LOGIC SCROLL TO TOP ---
const showScrollTop = ref(false)

const handleScroll = () => {
  showScrollTop.value = window.scrollY > 400
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
// ---------------------------

const goToCheckout = () => {
  const closeBtn = document.querySelector('#globalCartSidebar .btn-close') as HTMLElement
  if (closeBtn) closeBtn.click()
  setTimeout(() => { router.push('/checkout') }, 300)
}

const goToCart = () => {
  const closeBtn = document.querySelector('#globalCartSidebar .btn-close') as HTMLElement
  if (closeBtn) closeBtn.click()
  setTimeout(() => { router.push('/cart') }, 300)
}
</script>

<style>
body, html {
  margin: 0; padding: 0; overflow-x: hidden;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: #1a1a1a; 
}
body { padding-right: 0 !important; }
html { overflow-y: scroll !important; }

.app-background {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #1a1a1a; 
}

.page-content {
  background-color: #ffffff;
  flex-grow: 1;
  width: 100%;
}

.scroll-to-top-btn {
  position: fixed;
  bottom: 40px;
  right: 40px;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #000000;
  color: #ffffff;
  border: none;
  z-index: 1040;
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.scroll-to-top-btn:hover {
  background-color: #333333;
  transform: translateY(-3px);
}

.scroll-to-top-btn i {
  font-size: 1.2rem;
  font-weight: bold;
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.fade-black-enter-active,
.fade-black-leave-active {
  transition: opacity 0.15s ease-in-out, filter 0.15s ease-in-out;
}
.fade-black-enter-from,
.fade-black-leave-to {
  opacity: 0.1;
  filter: brightness(0.2); 
}

.cursor-pointer { cursor: pointer; }
.custom-empty-btn { transition: all 0.2s ease; color: #212529;}
.custom-empty-btn:hover { background-color: #e9ecef !important; }
.offcanvas-header .btn-close, .close-cart-item-btn i { transition: transform 0.3s ease-in-out; }
.offcanvas-header .btn-close:hover, .close-cart-item-btn:hover i { transform: rotate(90deg); }
</style>