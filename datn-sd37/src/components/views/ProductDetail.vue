<template>
  <div v-if="product" class="product-detail-page pb-5" style="font-family: 'Inter', sans-serif;">
    
    <div class="container-fluid px-4 px-xl-5 mt-4">
      <nav aria-label="breadcrumb" class="mb-4 small text-muted">
        <ol class="breadcrumb mb-0">
          <li class="breadcrumb-item"><router-link to="/" class="text-dark text-decoration-none">Trang Chủ</router-link></li>
          <li class="breadcrumb-item"><a href="#" class="text-dark text-decoration-none">Tất Cả Sản Phẩm</a></li>
          <li class="breadcrumb-item active" aria-current="page">{{ product.title }}</li>
        </ol>
      </nav>

      <div class="row gx-lg-5">
        <div class="col-lg-6 mb-5">
          <div class="sticky-top" style="top: 20px;">
            <div class="bg-light rounded-4 d-flex justify-content-center align-items-center mb-3 position-relative" style="height: 600px; background-color: #f1f1f1 !important;">
              <img :src="selectedImg" class="img-fluid mix-blend-multiply p-5" style="max-height: 100%;">
              <button class="btn btn-white bg-white shadow-sm rounded-circle position-absolute top-50 start-0 translate-middle ms-4"><i class="bi bi-chevron-left"></i></button>
              <button class="btn btn-white bg-white shadow-sm rounded-circle position-absolute top-50 end-0 translate-middle me-4"><i class="bi bi-chevron-right"></i></button>
            </div>
            <div class="d-flex gap-3">
              <div v-for="(img, idx) in [product.img1, product.img2, product.img1, product.img2]" :key="idx" 
                   class="bg-light rounded p-2 border cursor-pointer flex-fill text-center" 
                   :class="{'border-dark': selectedImg === img}" 
                   @click="selectedImg = img" style="height: 90px; background-color: #f1f1f1 !important;">
                <img :src="img" class="img-fluid mix-blend-multiply h-100">
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-6 pe-lg-5 pt-lg-4">
          <span class="badge bg-warning text-dark mb-3 px-2 py-1">Giảm Giá</span>
          <div class="d-flex align-items-center gap-2 mb-2 text-dark small">
            <div><i class="bi bi-star-fill text-dark"></i><i class="bi bi-star-fill text-dark"></i><i class="bi bi-star-fill text-dark"></i><i class="bi bi-star-fill text-dark"></i><i class="bi bi-star-fill text-dark"></i></div>
            <span>1337 đánh giá</span>
          </div>
          
          <h1 class="fw-bold text-dark display-5 mb-3 lh-sm" style="letter-spacing: -1px;">{{ product.title }}</h1>
          
          <div class="price-wrap fw-bold mb-3 d-flex align-items-center gap-2">
            <span style="color: #d12a2f;" class="fs-4">${{ product.price.toFixed(2) }}</span>
            <span class="text-decoration-line-through text-muted fw-normal" v-if="product.oldPrice">${{ product.oldPrice.toFixed(2) }}</span>
          </div>
          
          <p class="small text-dark mb-4">
            <a href="#" class="text-dark text-decoration-underline">Phí vận chuyển</a> được tính khi thanh toán.<br>
            Trả góp cho đơn hàng trên <strong>35,00 $</strong> với <span class="fw-bold text-white rounded px-1" style="background-color: #5a31f4; font-size: 0.75rem;">shop</span> <a href="#" class="text-dark"><u>Tìm hiểu thêm</u></a>
          </p>

          <div class="d-flex gap-4 fw-bold small text-dark mb-4">
            <span>Độ Cứng 9H</span><span>Độ Bóng Cao</span><span>Viền Gia Cố</span>
          </div>

          <p class="text-secondary mb-4 lh-base" style="font-size: 0.95rem;">
            Với kính 9H siêu trong suốt và bề mặt nhẵn, chống bám bẩn, Kính Cường Lực bảo vệ màn hình thiết bị của bạn mà không làm thay đổi cảm giác chạm nguyên bản.
          </p>

          <div class="mb-4">
            <label class="small fw-bold text-dark mb-2">Dòng Máy Của Bạn</label>
            <select class="form-select py-2 custom-select">
              <option v-for="model in product.models" :key="model">{{ model }}</option>
            </select>
          </div>

          <div class="d-flex gap-3 mb-3">
            <div class="d-flex align-items-center justify-content-between border border-dark-subtle rounded-2 px-3 py-2" style="width: 130px; background-color: #f8f9fa;">
              <i class="bi bi-dash cursor-pointer text-dark" @click="quantity > 1 ? quantity-- : null"></i>
              <span class="fw-medium text-dark">{{ quantity }}</span>
              <i class="bi bi-plus cursor-pointer text-dark" @click="quantity++"></i>
            </div>
            <button class="btn flex-grow-1 fw-bold text-dark rounded-2 border-0" style="background-color: #e8e8e8;" data-bs-toggle="offcanvas" data-bs-target="#globalCartSidebar" @click="addThisToCart">
              Thêm Vào Giỏ Hàng
            </button>
          </div>
          
          <button class="btn w-100 rounded-2 text-white mb-2 py-3 border-0" style="background-color: #5a31f4;">
            Mua ngay qua <span class="fw-bold fs-5" style="letter-spacing: -1px;">shop</span>
          </button>
          <div class="text-center mb-5 pb-4 border-bottom">
            <a href="#" class="text-dark small text-decoration-underline">Các phương thức thanh toán khác</a>
          </div>

          <div class="d-flex gap-4 text-dark small fw-medium">
            <span class="cursor-pointer"><i class="bi bi-box-arrow-up me-1"></i> Chia sẻ</span>
            <span class="cursor-pointer"><i class="bi bi-question-circle me-1"></i> Đặt câu hỏi</span>
          </div>
        </div>
      </div>
    </div>

    <div class="container-fluid px-4 px-xl-5 mt-5 pt-5 text-center">
      <div class="row justify-content-center text-center mx-auto" style="max-width: 900px;">
        <div class="col-md-3 mb-4">
          <i class="bi bi-hammer fs-2" style="color: #6c8a9c;"></i>
          <h6 class="fw-bold mt-3">Độ Cứng 9H, Siêu Mỏng</h6>
          <p class="small text-secondary px-2">Bảo vệ tối đa khỏi trầy xước và va đập mà không gây cộm máy.</p>
        </div>
        <div class="col-md-3 mb-4">
          <i class="bi bi-fingerprint fs-2" style="color: #6c8a9c;"></i>
          <h6 class="fw-bold mt-3">Chống Bám Bẩn</h6>
          <p class="small text-secondary px-2">Lớp phủ Oleophobic đẩy lùi dầu và dấu vân tay cho màn hình luôn sạch sẽ.</p>
        </div>
        <div class="col-md-3 mb-4">
          <i class="bi bi-shield-check fs-2" style="color: #6c8a9c;"></i>
          <h6 class="fw-bold mt-3">Viền Gia Cố</h6>
          <p class="small text-secondary px-2">Viền silicone giúp tăng cường khả năng chống vỡ góc.</p>
        </div>
        <div class="col-md-3 mb-4">
          <i class="bi bi-phone fs-2" style="color: #6c8a9c;"></i>
          <h6 class="fw-bold mt-3">Độ Nét HD</h6>
          <p class="small text-secondary px-2">Kính siêu trong suốt giữ nguyên độ chuẩn màu và độ nhạy cảm ứng.</p>
        </div>
      </div>
    </div>

    <div class="container-fluid px-4 px-xl-5 mt-5">
      <div class="row align-items-center mb-5 mx-auto" style="max-width: 1200px;">
        <div class="col-md-6 pe-lg-5 mb-4 mb-md-0">
          <h2 class="fw-bold text-dark mb-3">Thiết Kế Chính Xác</h2>
          <p class="text-secondary">Thiết kế tràn viền của chúng tôi bao phủ liền mạch toàn bộ màn hình của bạn mà không gây cản trở hay khó chịu khi vuốt chạm.</p>
        </div>
        <div class="col-md-6">
          <div class="bg-light rounded-4 d-flex justify-content-center align-items-center" style="height: 400px; background-color: #dcdcdc !important;">
            <img :src="product.img1" class="img-fluid mix-blend-multiply p-5" style="max-height: 100%;">
          </div>
        </div>
      </div>

      <div class="row align-items-center mb-5 mx-auto flex-row-reverse" style="max-width: 1200px;">
        <div class="col-md-6 ps-lg-5 mb-4 mb-md-0">
          <h2 class="fw-bold text-dark mb-3">Cảm Giác Nguyên Bản</h2>
          <p class="text-secondary">Kính cường lực bảo vệ mạnh mẽ mà không làm giảm cảm giác bề mặt, độ trong suốt hay chất lượng hiển thị. Mang lại trải nghiệm vuốt chạm chân thực như chính màn hình gốc.</p>
        </div>
        <div class="col-md-6">
          <div class="bg-light rounded-4 d-flex justify-content-center align-items-center" style="height: 400px; background-color: #dcdcdc !important;">
            <img :src="product.img2" class="img-fluid mix-blend-multiply p-5" style="max-height: 100%;">
          </div>
        </div>
      </div>
    </div>

    <div class="container mt-5 pt-5 border-top border-light-subtle" style="max-width: 900px;">
      <h3 class="text-center fw-bold mb-4">Đánh Giá Của Khách Hàng</h3>
      <div class="d-flex justify-content-center align-items-center gap-5 mb-5">
        <div class="text-center">
          <div class="fs-5"><i class="bi bi-star-fill text-dark"></i><i class="bi bi-star-fill text-dark"></i><i class="bi bi-star-fill text-dark"></i><i class="bi bi-star-fill text-dark"></i><i class="bi bi-star-fill text-dark"></i></div>
          <span class="small fw-bold">4.89 trên 5</span><br>
          <span class="small text-muted">Dựa trên 1337 đánh giá</span>
        </div>
        <button class="btn btn-dark rounded-1 px-4 py-2">Viết đánh giá</button>
      </div>

      <div class="review-item border-bottom pb-4 mb-4">
        <div class="d-flex justify-content-between">
          <div class="fs-6"><i class="bi bi-star-fill text-dark"></i><i class="bi bi-star-fill text-dark"></i><i class="bi bi-star-fill text-dark"></i><i class="bi bi-star-fill text-dark"></i><i class="bi bi-star-half text-dark"></i></div>
          <span class="small text-muted">12/04/2025</span>
        </div>
        <div class="fw-bold small my-1">Diego O. <span class="badge bg-secondary ms-1" style="font-size: 0.6rem;">Đã xác minh</span></div>
        <p class="small text-dark mb-0 lh-base">Kính cường lực chất lượng tuyệt vời và cảm giác rất chắc chắn. Quá trình dán dễ dàng và độ trong suốt rất tốt. Điểm trừ duy nhất là đường viền đen bao quanh các mép kính. Nó làm giảm một chút diện tích sử dụng của màn hình, có thể nhận thấy rõ khi vuốt từ hai bên cạnh vào. Nếu viền này mỏng hơn hoặc được loại bỏ thì sẽ là một sản phẩm hoàn hảo. Dù sao thì đây vẫn là một lớp bảo vệ màn hình cực kỳ đáng tiền.</p>
      </div>
    </div>

    <div class="sticky-bottom-bar bg-white border-top py-3 px-4 d-none d-md-flex justify-content-between align-items-center shadow-lg" :class="{'show-sticky': scrollY > 600}">
      <div class="d-flex align-items-center gap-3">
        <div class="bg-light border rounded" style="width: 50px; height: 50px; background-color: #f1f1f1 !important;">
          <img :src="product.img1" class="img-fluid mix-blend-multiply h-100 object-fit-contain">
        </div>
        <div>
          <h6 class="m-0 fw-medium text-dark small">{{ product.title }}</h6>
          <span class="fw-bold" style="color: #d12a2f; font-size: 0.85rem;">${{ product.price.toFixed(2) }}</span>
          <span class="text-decoration-line-through text-muted fw-normal ms-2" style="font-size: 0.8rem;" v-if="product.oldPrice">${{ product.oldPrice.toFixed(2) }}</span>
        </div>
      </div>

      <div class="d-flex align-items-center gap-3">
        <div class="d-flex align-items-center justify-content-between border border-dark-subtle rounded-2 px-2 py-1" style="width: 100px; background-color: #f8f9fa;">
          <i class="bi bi-dash cursor-pointer text-dark" @click="quantity > 1 ? quantity-- : null"></i>
          <span class="fw-medium text-dark">{{ quantity }}</span>
          <i class="bi bi-plus cursor-pointer text-dark" @click="quantity++"></i>
        </div>
        <button class="btn btn-dark fw-bold px-4" data-bs-toggle="offcanvas" data-bs-target="#globalCartSidebar" @click="addThisToCart">
          Thêm Vào Giỏ Hàng
        </button>
      </div>
    </div>

  </div>
  
  <div v-else class="text-center py-5 mt-5">
    <h2>Không tìm thấy sản phẩm</h2>
    <router-link to="/" class="btn btn-dark mt-3">Trở Về Danh Mục</router-link>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { allProducts, addToCart, type Product } from '@/store' 

const route = useRoute()
const product = ref<Product | undefined>(undefined)
const selectedImg = ref('')
const quantity = ref(1)
const scrollY = ref(0)

const loadProduct = () => {
  const id = Number(route.params.id)
  product.value = allProducts.find(p => p.id === id)
  if (product.value) {
    selectedImg.value = product.value.img1
    quantity.value = 1
  }
}

const handleScroll = () => { scrollY.value = window.scrollY }

onMounted(() => {
  loadProduct()
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const addThisToCart = () => {
  if (product.value) addToCart(product.value, quantity.value)
}

watch(() => route.params.id, loadProduct)
</script>

<style scoped>
.cursor-pointer { cursor: pointer; }
.mix-blend-multiply { mix-blend-mode: multiply; }
.custom-select:focus { border-color: #000; box-shadow: 0 0 0 1px #000; }

.sticky-bottom-bar {
  position: fixed;
  bottom: -100px;
  left: 0;
  width: 100%;
  transition: bottom 0.3s ease-in-out;
  z-index: 1040;
}
.sticky-bottom-bar.show-sticky {
  bottom: 0;
}
</style>