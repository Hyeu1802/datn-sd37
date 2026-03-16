<template>
  <div class="collection-page pb-5">

    <div class="hero-section" style="background-color: #f0f7f8; padding: 60px 0;">
      <div class="container-fluid px-4 px-xl-5">
        <div class="row align-items-center">
          <div class="col-md-6 text-center text-md-start mb-4 mb-md-0 pl-md-5">
            <h1 class="fw-bold mb-3 display-5 text-dark" style="letter-spacing: -1px;">Kính Chống Nhìn Trộm<br>iPhone
            </h1>
            <div class="d-flex justify-content-center justify-content-md-start align-items-center gap-2 mb-4">
              <div class="text-warning fs-5">
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i
                  class="bi bi-star-fill"></i><i class="bi bi-star-half"></i>
              </div>
              <span class="text-dark small fw-medium">Khách hàng hài lòng</span>
            </div>

            <div class="d-flex justify-content-center justify-content-md-start gap-4">
              <div class="text-center">
                <i class="bi bi-eye-slash fs-3" style="color: #2b7074 !important;"></i>
                <div class="small fw-medium mt-1 text-dark">Chống Nhìn Trộm 28°</div>
              </div>
              <div class="text-center">
                <i class="bi bi-droplet fs-3" style="color: #2b7074 !important;"></i>
                <div class="small fw-medium mt-1 text-dark">Độ Nét HD</div>
              </div>
              <div class="text-center">
                <i class="bi bi-layers fs-3" style="color: #2b7074 !important;"></i>
                <div class="small fw-medium mt-1 text-dark">Viền Silicone</div>
              </div>
            </div>
          </div>
          <div class="col-md-6 text-center">
            <img src="https://via.placeholder.com/400x400/f0f7f8/111111?text=Privacy+Glass" alt="Kính Chống Nhìn Trộm"
              class="img-fluid" style="max-height: 380px;">
          </div>
        </div>
      </div>
    </div>

    <div class="container-fluid px-4 px-xl-5 mt-5">
      <div class="row">

        <div class="col-lg-3 d-none d-lg-block pe-5">
          <div class="filter-group mb-4 pb-3 border-bottom border-light-subtle">
            <h6 class="fw-bold d-flex justify-content-between align-items-center mb-3 text-dark cursor-pointer"
              @click="isTypeExpanded = !isTypeExpanded">
              Loại Kính <span class="toggle-icon" :class="{ 'expanded': isTypeExpanded }"></span>
            </h6>
            <div v-show="isTypeExpanded">
              <div class="form-check custom-checkbox mb-2">
                <input class="form-check-input" type="checkbox" id="typePrivacy" value="Kính Chống Nhìn Trộm"
                  v-model="selectedTypes">
                <label class="form-check-label text-secondary" for="typePrivacy">Kính Chống Nhìn Trộm <span
                    class="text-muted">(12)</span></label>
              </div>
            </div>
          </div>

          <div class="filter-group mb-4 pb-3 border-bottom border-light-subtle">
            <h6 class="fw-bold d-flex justify-content-between align-items-center mb-3 text-dark cursor-pointer"
              @click="isPhoneModelExpanded = !isPhoneModelExpanded">
              Dòng Máy <span class="toggle-icon" :class="{ 'expanded': isPhoneModelExpanded }"></span>
            </h6>
            <div v-show="isPhoneModelExpanded">
              <div class="form-check custom-checkbox custom-filter-item mb-2" v-for="model in visiblePhoneModels"
                :key="model.name">
                <input class="form-check-input" type="checkbox" :id="model.name" :value="model.name"
                  v-model="selectedModels">
                <label
                  class="form-check-label text-secondary d-flex justify-content-between align-items-center w-100 pe-4"
                  :for="model.name">
                  <span class="text-truncate">{{ model.name }}</span>
                  <span class="text-muted ms-2 flex-shrink-0">({{ model.count }})</span>
                </label>
              </div>
              <a href="#" @click.prevent="toggleShowModels"
                class="text-dark fw-bold small text-decoration-underline mt-2 d-inline-block">
                {{ showAllModels ? '- Thu Gọn' : '+ Xem Thêm' }}
              </a>
            </div>
          </div>

          <div class="filter-group mb-4">
            <h6 class="fw-bold d-flex justify-content-between align-items-center mb-3 text-dark cursor-pointer"
              @click="isFeaturesExpanded = !isFeaturesExpanded">
              Tính Năng Nổi Bật <span class="toggle-icon" :class="{ 'expanded': isFeaturesExpanded }"></span>
            </h6>
            <div v-show="isFeaturesExpanded">
              <div class="form-check custom-checkbox custom-filter-item mb-2" v-for="feature in features"
                :key="feature.name">
                <input class="form-check-input" type="checkbox" :id="feature.name" :value="feature.name"
                  v-model="selectedFeatures">
                <label
                  class="form-check-label text-secondary d-flex justify-content-between align-items-center w-100 pe-4"
                  :for="feature.name">
                  <span class="text-truncate">{{ feature.name }}</span>
                  <span class="text-muted ms-2 flex-shrink-0">({{ feature.count }})</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-9">
          <div class="d-flex justify-content-between align-items-center mb-4 pb-2">
            <span class="text-dark fw-medium small">{{ filteredAndSortedProducts.length }} sản phẩm</span>
            <div class="d-flex align-items-center gap-2">
              <span class="text-dark fw-medium small">Sắp xếp:</span>
              <select class="form-select border-1 border-dark-subtle fw-medium py-1 text-dark custom-select rounded-1"
                style="width: auto; font-size: 0.9rem;" v-model="sortBy">
                <option value="Nổi Bật">Nổi Bật</option>
                <option value="Bán Chạy Nhất">Bán Chạy Nhất</option>
                <option value="Tên: A-Z">Tên: A-Z</option>
                <option value="Tên: Z-A">Tên: Z-A</option>
                <option value="Giá: Thấp đến Cao">Giá: Thấp đến Cao</option>
                <option value="Giá: Cao đến Thấp">Giá: Cao đến Thấp</option>
              </select>
            </div>
          </div>

          <div v-if="filteredAndSortedProducts.length === 0" class="text-center py-5">
            <h5 class="text-muted">Không tìm thấy sản phẩm phù hợp.</h5>
            <button class="btn btn-outline-dark mt-3" @click="clearFilters">Xóa Bộ Lọc</button>
          </div>

          <div class="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-4" v-else>
            <div class="col" v-for="product in paginatedProducts" :key="product.id">
              <div class="product-card position-relative">

                <div class="image-wrapper bg-light rounded-2 overflow-hidden position-relative mb-3"
                  style="aspect-ratio: 1/1; background-color: #e8e8e8 !important;">
                  <router-link :to="'/product/' + product.id" class="d-block w-100 h-100 text-decoration-none">
                    <img :src="product.img1"
                      class="img-fluid w-100 h-100 object-fit-contain p-4 main-img mix-blend-multiply" alt="Product">
                    <img :src="product.img2"
                      class="img-fluid w-100 h-100 object-fit-contain p-4 hover-img position-absolute top-0 start-0 mix-blend-multiply"
                      alt="Product Hover">
                  </router-link>

                  <button
                    class="btn shadow-sm fw-bold rounded-pill add-to-cart-btn position-absolute start-50 translate-middle-x"
                    data-bs-toggle="offcanvas" data-bs-target="#globalCartSidebar" @click="addToCart(product, 1)">
                    Thêm Vào Giỏ
                  </button>

                  <button
                    class="btn btn-white bg-white shadow-sm rounded-circle d-flex justify-content-center align-items-center quick-view-btn position-absolute top-0 end-0 m-3"
                    style="width: 40px; height: 40px;" data-bs-toggle="offcanvas" data-bs-target="#quickViewSidebar"
                    @click="openQuickView(product)">
                    <i class="bi bi-search text-dark"></i>
                  </button>
                </div>

                <div class="product-info text-start">
                  <div class="text-secondary small mb-1" style="font-size: 0.8rem;">{{ product.type }}</div>

                  <router-link :to="'/product/' + product.id" class="text-decoration-none text-dark">
                    <h6 class="fw-medium mb-2 product-title lh-base" style="font-size: 0.9rem;">{{ product.title }}</h6>
                  </router-link>

                  <div class="price-wrap fw-bold" style="font-size: 0.9rem;">
                    <span style="color: #d12a2f;" class="me-2">${{ product.price.toFixed(2) }}</span>
                    <span class="text-decoration-line-through text-muted fw-normal" v-if="product.oldPrice">${{
                      product.oldPrice.toFixed(2) }}</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <div class="d-flex justify-content-center align-items-center mt-5 pt-3 gap-3" v-if="totalPages > 1">
            <template v-for="page in totalPages" :key="page">
              <span v-if="currentPage === page"
                class="fw-bold rounded-circle d-flex justify-content-center align-items-center bg-light cursor-pointer"
                style="width: 35px; height: 35px;">
                {{ page }}
              </span>
              <a v-else href="#" @click.prevent="currentPage = page"
                class="text-dark text-decoration-none fw-medium cursor-pointer">
                {{ page }}
              </a>
            </template>
            <a href="#" v-if="currentPage < totalPages" @click.prevent="currentPage++"
              class="text-dark text-decoration-none fw-medium ms-2 cursor-pointer">
              Tiếp <i class="bi bi-chevron-right small"></i>
            </a>
          </div>

        </div>
      </div>
    </div>

    <div class="offcanvas offcanvas-end border-0 shadow" tabindex="-1" id="quickViewSidebar"
      style="width: 420px; font-family: 'Inter', sans-serif;">
      <div class="offcanvas-header pb-0 justify-content-end">
        <button type="button" class="btn-close text-reset shadow-none" data-bs-dismiss="offcanvas"></button>
      </div>

      <div class="offcanvas-body pt-0 px-4" v-if="selectedProduct">
        <div class="text-center mb-4">
          <div class="bg-light rounded-4 d-flex justify-content-center align-items-center mb-3"
            style="height: 350px; background-color: #f1f1f1 !important;">
            <img :src="selectedProduct.img1" class="img-fluid mix-blend-multiply p-4" style="max-height: 100%;">
          </div>
        </div>
        <h2 class="fw-bold text-dark lh-sm mb-3" style="font-size: 1.8rem; letter-spacing: -0.5px;">{{
          selectedProduct.title
          }}</h2>
        <div class="price-wrap fw-bold mb-2" style="font-size: 1.2rem;">
          <span style="color: #d12a2f;" class="me-2">${{ selectedProduct.price.toFixed(2) }}</span>
          <span class="text-decoration-line-through text-muted fw-normal fs-6" v-if="selectedProduct.oldPrice">${{
            selectedProduct.oldPrice.toFixed(2) }}</span>
        </div>
        <div class="small text-dark mb-4 lh-base">
          <a href="#" class="text-dark text-decoration-underline">Phí vận chuyển</a> được tính khi thanh toán.<br>
        </div>
        <p class="small text-secondary mb-4 lh-base" style="font-size: 0.9rem;">
          Kính Cường Lực Chống Nhìn Trộm LATRA là sự lựa chọn bảo vệ tối ưu và bảo mật tốt nhất dành cho iPhone.
        </p>

        <div class="d-flex gap-2 mb-3">
          <div
            class="d-flex align-items-center justify-content-between border border-dark-subtle rounded-pill px-3 py-2"
            style="width: 120px;">
            <i class="bi bi-dash fs-5 cursor-pointer" @click="quantity > 1 ? quantity-- : null"></i>
            <span class="fw-medium text-dark">{{ quantity }}</span>
            <i class="bi bi-plus fs-5 cursor-pointer" @click="quantity++"></i>
          </div>

          <button class="btn flex-grow-1 rounded-pill fw-bold text-white bg-dark" data-bs-toggle="offcanvas"
            data-bs-target="#globalCartSidebar" @click="addToCart(selectedProduct, quantity)">
            Thêm Vào Giỏ
          </button>
        </div>

        <button class="btn w-100 rounded-pill text-white mb-2 py-3" style="background-color: #5a31f4;">
          Mua ngay qua <span class="fw-bold fs-5" style="letter-spacing: -1px;">shop</span>
        </button>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

// Import Global Store
import { type Product, addToCart } from '@/store'

const isTypeExpanded = ref(true)
const isPhoneModelExpanded = ref(true)
const isFeaturesExpanded = ref(true)

const currentPage = ref(1)
const itemsPerPage = 8

const selectedProduct = ref<Product | null>(null)
const quantity = ref(1)
const selectedTypes = ref<string[]>([])
const selectedModels = ref<string[]>([])
const selectedFeatures = ref<string[]>([])
const sortBy = ref<string>('Nổi Bật')
const showAllModels = ref(false)

const openQuickView = (product: Product) => {
  selectedProduct.value = product
  quantity.value = 1
}

const clearFilters = () => {
  selectedTypes.value = []
  selectedModels.value = []
  selectedFeatures.value = []
}

const toggleShowModels = () => {
  showAllModels.value = !showAllModels.value
}

// BỘ LỌC DÒNG MÁY ĐÃ VIỆT HÓA
const phoneModels = ref([
  { name: 'iPhone 17 Pro Max', count: 1 }, { name: 'iPhone 17 Pro', count: 1 },
  { name: 'iPhone 17 Air', count: 1 }, { name: 'iPhone 17', count: 1 },
  { name: 'iPhone 16 Pro Max', count: 1 }, { name: 'iPhone 16 Pro', count: 1 },
  { name: 'iPhone 16 Plus', count: 1 }, { name: 'iPhone 16', count: 1 },
  { name: 'iPhone 15 Pro Max', count: 1 }, { name: 'iPhone 15 Pro', count: 1 },
  { name: 'iPhone 14 Pro Max', count: 1 }, { name: 'iPhone 14 Pro', count: 1 }
])

const visiblePhoneModels = computed(() => showAllModels.value ? phoneModels.value : phoneModels.value.slice(0, 10))

// BỘ LỌC TÍNH NĂNG ĐÃ VIỆT HÓA
const features = ref([
  { name: 'Chống Nhìn Trộm 28°', count: 12 },
  { name: 'Độ Cứng 9H', count: 12 },
  { name: 'Độ Nét HD', count: 12 },
  { name: 'Viền Silicone', count: 12 },
  { name: 'Chống Vân Tay', count: 12 }
])

// DỮ LIỆU TĨNH SẢN PHẨM (Đã Việt Hóa)
const products = ref<Product[]>([
  { id: 301, title: 'Kính Chống Nhìn Trộm iPhone 17 Pro Max', price: 35.00, oldPrice: 40.00, type: 'Kính Chống Nhìn Trộm', models: ['iPhone 17 Pro Max'], features: ['Chống Nhìn Trộm 28°', 'Độ Cứng 9H', 'Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i17_STD_GLS_PRV_01_496796d9-e55f-4385-b12e-303a726bb55c.jpg?v=1752861797&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i17_STD_GLS_PRV_02_b4bd1cac-6837-4596-8850-c43c63cc3589.jpg?v=1752861797&width=1620' },
  { id: 302, title: 'Kính Chống Nhìn Trộm iPhone 17 Pro', price: 35.00, oldPrice: 40.00, type: 'Kính Chống Nhìn Trộm', models: ['iPhone 17 Pro'], features: ['Chống Nhìn Trộm 28°', 'Độ Nét HD', 'Viền Silicone'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i17_STD_GLS_PRV_01_496796d9-e55f-4385-b12e-303a726bb55c.jpg?v=1752861797&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i17_STD_GLS_PRV_02_b4bd1cac-6837-4596-8850-c43c63cc3589.jpg?v=1752861797&width=1620' },
  { id: 303, title: 'Kính Chống Nhìn Trộm iPhone 17 Air', price: 39.00, oldPrice: 45.00, type: 'Kính Chống Nhìn Trộm', models: ['iPhone 17 Air'], features: ['Chống Nhìn Trộm 28°', 'Thiết Kế 3D', 'Chống Vân Tay'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i17_STD_GLS_PRV_01_496796d9-e55f-4385-b12e-303a726bb55c.jpg?v=1752861797&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i17_STD_GLS_PRV_02_b4bd1cac-6837-4596-8850-c43c63cc3589.jpg?v=1752861797&width=1620' },
  { id: 304, title: 'Kính Chống Nhìn Trộm iPhone 17', price: 35.00, oldPrice: 40.00, type: 'Kính Chống Nhìn Trộm', models: ['iPhone 17'], features: ['Chống Nhìn Trộm 28°', 'Độ Cứng 9H'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i17_STD_GLS_PRV_01_496796d9-e55f-4385-b12e-303a726bb55c.jpg?v=1752861797&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i17_STD_GLS_PRV_02_b4bd1cac-6837-4596-8850-c43c63cc3589.jpg?v=1752861797&width=1620' },
  { id: 305, title: 'Kính Chống Nhìn Trộm iPhone 16 Pro Max', price: 35.00, oldPrice: 40.00, type: 'Kính Chống Nhìn Trộm', models: ['iPhone 16 Pro Max'], features: ['Chống Nhìn Trộm 28°', 'Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_01.png?v=1725580049&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_02.png?v=1725580048&width=1620' },
  { id: 306, title: 'Kính Chống Nhìn Trộm iPhone 16 Pro', price: 35.00, oldPrice: 40.00, type: 'Kính Chống Nhìn Trộm', models: ['iPhone 16 Pro'], features: ['Chống Nhìn Trộm 28°', 'Chống Vân Tay'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_01.png?v=1725580049&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_02.png?v=1725580048&width=1620' },
  { id: 307, title: 'Kính Chống Nhìn Trộm iPhone 16 Plus', price: 35.00, oldPrice: 40.00, type: 'Kính Chống Nhìn Trộm', models: ['iPhone 16 Plus'], features: ['Chống Nhìn Trộm 28°', 'Chống Bám Bẩn'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_01.png?v=1725580049&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_02.png?v=1725580048&width=1620' },
  { id: 308, title: 'Kính Chống Nhìn Trộm iPhone 16', price: 35.00, oldPrice: 40.00, type: 'Kính Chống Nhìn Trộm', models: ['iPhone 16'], features: ['Chống Nhìn Trộm 28°', 'Độ Cứng 9H'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_01.png?v=1725580049&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_02.png?v=1725580048&width=1620' },
  { id: 309, title: 'Kính Chống Nhìn Trộm iPhone 15 Pro Max', price: 29.00, oldPrice: 35.00, type: 'Kính Chống Nhìn Trộm', models: ['iPhone 15 Pro Max'], features: ['Chống Nhìn Trộm 28°', 'Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_01.png?v=1725580049&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_02.png?v=1725580048&width=1620' },
  { id: 310, title: 'Kính Chống Nhìn Trộm iPhone 15 Pro', price: 29.00, oldPrice: 35.00, type: 'Kính Chống Nhìn Trộm', models: ['iPhone 15 Pro'], features: ['Chống Nhìn Trộm 28°', 'Viền Silicone'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_01.png?v=1725580049&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_02.png?v=1725580048&width=1620' },
  { id: 311, title: 'Kính Chống Nhìn Trộm iPhone 14 Pro Max', price: 25.00, oldPrice: 30.00, type: 'Kính Chống Nhìn Trộm', models: ['iPhone 14 Pro Max'], features: ['Chống Nhìn Trộm 28°', 'Chống Vân Tay'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_01.png?v=1725580049&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_02.png?v=1725580048&width=1620' },
  { id: 312, title: 'Kính Chống Nhìn Trộm iPhone 14 Pro', price: 25.00, oldPrice: 30.00, type: 'Kính Chống Nhìn Trộm', models: ['iPhone 14 Pro'], features: ['Độ Nét HD', 'Chống Vân Tay'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_01.png?v=1725580049&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_02.png?v=1725580048&width=1620' }
])

const filteredAndSortedProducts = computed(() => {
  let result = products.value
  if (selectedTypes.value.length > 0) result = result.filter(p => selectedTypes.value.includes(p.type))
  if (selectedModels.value.length > 0) result = result.filter(p => p.models.some(m => selectedModels.value.includes(m)))
  if (selectedFeatures.value.length > 0) result = result.filter(p => p.features.some(f => selectedFeatures.value.includes(f)))
  switch (sortBy.value) {
    case 'Tên: A-Z': result = [...result].sort((a, b) => a.title.localeCompare(b.title)); break;
    case 'Tên: Z-A': result = [...result].sort((a, b) => b.title.localeCompare(a.title)); break;
    case 'Giá: Thấp đến Cao': result = [...result].sort((a, b) => a.price - b.price); break;
    case 'Giá: Cao đến Thấp': result = [...result].sort((a, b) => b.price - a.price); break;
  }
  return result
})

watch(filteredAndSortedProducts, () => { currentPage.value = 1 })
const totalPages = computed(() => Math.ceil(filteredAndSortedProducts.value.length / itemsPerPage))
const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredAndSortedProducts.value.slice(start, end)
})
</script>

<style scoped>
.collection-page {
  font-family: 'Inter', -apple-system, sans-serif;
}

.custom-checkbox .form-check-input {
  border-radius: 2px;
  border-color: #d2d2d7;
  width: 1.1em;
  height: 1.1em;
  cursor: pointer;
  margin-top: 0.2em;
}

.custom-checkbox .form-check-input:checked {
  background-color: #212529;
  border-color: #212529;
}

.custom-checkbox label {
  cursor: pointer;
  font-size: 0.9rem;
}

.custom-select:focus {
  outline: none;
  box-shadow: 0 0 0 1px #000;
  border-color: #000;
}

.product-card {
  cursor: pointer;
}

.mix-blend-multiply {
  mix-blend-mode: multiply;
}

/* --- CODE FIX HIỆU ỨNG ẢNH ĐÈ NHAU --- */
.product-card .main-img {
  opacity: 1;
  transition: opacity 0.3s ease;
}

.product-card:hover .main-img {
  opacity: 0;
  /* Ẩn ảnh chính đi khi hover */
}

.product-card .hover-img {
  opacity: 0;
  transition: opacity 0.3s ease;
}

.product-card:hover .hover-img {
  opacity: 1;
  /* Hiện ảnh số 2 lên khi hover */
}

/* ------------------------------------ */

.product-card .add-to-cart-btn {
  opacity: 0;
  bottom: 10px;
  width: 85%;
  padding: 12px 0;
  transition: all 0.3s ease;
  z-index: 2;
  font-size: 0.9rem;
  background-color: #ffffff;
  color: #000000;
  border: none;
}

.product-card:hover .add-to-cart-btn {
  opacity: 1;
  bottom: 20px;
}

.product-card .add-to-cart-btn:hover {
  background-color: #000000 !important;
  color: #ffffff !important;
}

.product-card:hover .product-title {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.quick-view-btn {
  opacity: 0;
  transform: scale(0.9);
  transition: all 0.2s ease;
  z-index: 3;
}

.product-card:hover .quick-view-btn {
  opacity: 1;
  transform: scale(1);
}

.quick-view-btn:hover {
  transform: scale(1.1) !important;
}

.toggle-icon {
  width: 14px;
  height: 14px;
  position: relative;
  display: inline-block;
  transition: transform 0.4s ease;
}

.toggle-icon::before,
.toggle-icon::after {
  content: "";
  position: absolute;
  background-color: #212529;
  transition: transform 0.4s ease;
}

.toggle-icon::before {
  top: 6px;
  left: 0;
  width: 14px;
  height: 2px;
}

.toggle-icon::after {
  top: 0;
  left: 6px;
  width: 2px;
  height: 14px;
}

.toggle-icon.expanded {
  transform: rotate(180deg);
}

.toggle-icon.expanded::after {
  transform: rotate(90deg);
}

.cursor-pointer {
  cursor: pointer;
}

.cursor-pointer:hover {
  opacity: 0.8;
}
</style>