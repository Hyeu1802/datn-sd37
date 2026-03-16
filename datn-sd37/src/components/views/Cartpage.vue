<template>
  <div class="cart-page pb-5" style="min-height: 80vh; font-family: 'Inter', sans-serif;">
    <div class="container mt-5 pt-4">
      
      <h1 class="text-center fw-bold mb-5 text-dark" style="letter-spacing: -1px;">Giỏ hàng của bạn</h1>

      <div v-if="cart.length === 0" class="text-center py-5">
        <h4 class="text-muted mb-4">Giỏ hàng của bạn đang trống.</h4>
        <router-link to="/" class="btn btn-dark rounded-pill px-5 py-3 fw-bold">Tiếp tục mua sắm</router-link>
      </div>

      <div v-else>
        <div class="row d-none d-md-flex border-bottom pb-2 mb-4 text-dark fw-bold small">
          <div class="col-md-6">Sản phẩm</div>
          <div class="col-md-2 text-center">Giá</div>
          <div class="col-md-2 text-center">Số lượng</div>
          <div class="col-md-2 text-end">Tổng cộng</div>
        </div>

        <div v-for="item in cart" :key="item.id" class="row align-items-center py-4 border-bottom border-light-subtle">
          
          <div class="col-12 col-md-6 d-flex align-items-center mb-3 mb-md-0">
            <div class="bg-light rounded p-2 me-4 d-flex justify-content-center align-items-center" style="width: 100px; height: 100px; background-color: #f1f1f1 !important;">
              <img :src="item.img1" class="img-fluid mix-blend-multiply" style="max-height: 100%;">
            </div>
            <div>
              <h6 class="fw-medium text-dark mb-1">{{ item.title }}</h6>
              <a href="#" @click.prevent="removeFromCart(item.id)" class="text-dark small text-decoration-underline-hover">Xóa</a>
            </div>
          </div>

          <div class="col-4 col-md-2 text-md-center fw-medium text-dark">
            <span class="d-md-none text-muted small me-2">Giá:</span>
            ${{ item.price.toFixed(2) }}
          </div>

          <div class="col-4 col-md-2 d-flex justify-content-md-center">
            <div class="d-flex align-items-center justify-content-between border border-dark-subtle rounded-pill px-3 py-2" style="width: 110px;">
              <i class="bi bi-dash cursor-pointer" @click="updateCartQuantity(item.id, -1)"></i>
              <span class="fw-medium text-dark">{{ item.cartQuantity }}</span>
              <i class="bi bi-plus cursor-pointer" @click="updateCartQuantity(item.id, 1)"></i>
            </div>
          </div>

          <div class="col-4 col-md-2 text-end fw-bold text-dark">
            <span class="d-md-none text-muted small me-2">Tổng:</span>
            ${{ (item.price * item.cartQuantity).toFixed(2) }}
          </div>

        </div>

        <div class="row justify-content-end mt-5">
          <div class="col-md-6 col-lg-5">
            
            <div class="text-center mb-4">
              <p class="small fw-medium text-dark mb-2">Đạt mục tiêu & nhận phần thưởng</p>
              <div class="d-flex justify-content-between px-3 mb-1" style="font-size: 0.75rem;">
                <span class="text-muted">Còn ${{ Math.max(0, 41 - cartTotal).toFixed(2) }} nữa</span>
                <span class="text-muted">Còn ${{ Math.max(0, 71 - cartTotal).toFixed(2) }} nữa</span>
              </div>
              <div class="position-relative w-100 bg-light rounded-pill mb-2" style="height: 6px;">
                <div class="position-absolute top-0 start-0 h-100 rounded-pill" style="background-color: #78a9a0; transition: width 0.3s ease;" :style="{ width: progressPercentage + '%' }"></div>
                <div class="position-absolute top-50 translate-middle rounded-circle d-flex justify-content-center align-items-center" style="left: 50%; width: 16px; height: 16px; background-color: #78a9a0;"><i class="bi bi-star-fill text-white" style="font-size: 8px;"></i></div>
                <div class="position-absolute top-50 translate-middle rounded-circle d-flex justify-content-center align-items-center" style="left: 100%; width: 16px; height: 16px; background-color: #78a9a0;"><i class="bi bi-star-fill text-white" style="font-size: 8px;"></i></div>
              </div>
              <div class="d-flex justify-content-between px-3" style="font-size: 0.75rem;">
                <span class="fw-medium text-dark">Tặng Cáp Sạc</span>
                <span class="fw-medium text-dark">Tặng Củ Sạc</span>
              </div>
            </div>

            <div class="d-flex justify-content-between align-items-end mb-2">
              <h5 class="fw-bold text-dark m-0">Tổng tạm tính</h5>
              <h4 class="fw-bold text-dark m-0">${{ cartTotal.toFixed(2) }} USD</h4>
            </div>
            <p class="small text-secondary mb-4">Thuế và <a href="#" class="text-dark text-decoration-underline">Phí vận chuyển</a> tính khi thanh toán</p>
            
            <router-link to="/checkout" class="btn btn-dark w-100 py-3 fw-bold rounded-2 mb-3">Thanh Toán</router-link>

            <div class="d-flex gap-2">
              <button class="btn flex-grow-1 text-white fw-bold py-2 rounded-2 border-0" style="background-color: #5a31f4;">shop</button>
              <button class="btn flex-grow-1 fw-bold py-2 rounded-2 border-0" style="background-color: #ffc439; color: #003087;">PayPal</button>
              <button class="btn flex-grow-1 text-white fw-bold py-2 rounded-2 border-0 bg-dark"><i class="bi bi-google"></i> Pay</button>
            </div>

          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { cart, cartTotal, progressPercentage, updateCartQuantity, removeFromCart } from '@/store'
</script>

<style scoped>
.mix-blend-multiply { mix-blend-mode: multiply; }
.cursor-pointer { cursor: pointer; }
.text-decoration-underline-hover { text-decoration: none; }
.text-decoration-underline-hover:hover { text-decoration: underline; }
</style>