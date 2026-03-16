<template>
  <div class="collection-page pb-5">

    <div class="hero-section" style="background-color: #eef5f9; padding: 60px 0;">
      <div class="container-fluid px-4 px-xl-5">
        <div class="row align-items-center">
          <div class="col-md-6 text-center text-md-start mb-4 mb-md-0 pl-md-5">
            <h1 class="fw-bold mb-3 display-5 text-dark" style="letter-spacing: -1px;">Kính Cường Lực iPhone</h1>
            <div class="d-flex justify-content-center justify-content-md-start align-items-center gap-2 mb-4">
              <div class="text-warning fs-5">
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i
                  class="bi bi-star-fill"></i><i class="bi bi-star-half"></i>
              </div>
              <span class="text-dark small fw-medium">Hơn 1.300+ Khách hàng hài lòng</span>
            </div>

            <div class="d-flex justify-content-center justify-content-md-start gap-4">
              <div class="text-center">
                <i class="bi bi-hammer fs-3 text-secondary" style="color: #6c8a9c !important;"></i>
                <div class="small fw-medium mt-1 text-dark">Độ Cứng 9H</div>
              </div>
              <div class="text-center">
                <i class="bi bi-droplet fs-3 text-secondary" style="color: #6c8a9c !important;"></i>
                <div class="small fw-medium mt-1 text-dark">Độ Nét HD</div>
              </div>
              <div class="text-center">
                <i class="bi bi-layers fs-3 text-secondary" style="color: #6c8a9c !important;"></i>
                <div class="small fw-medium mt-1 text-dark">Viền Silicone</div>
              </div>
            </div>
          </div>
          <div class="col-md-6 text-center">
            <img src="https://via.placeholder.com/400x300/eef5f9/212529?text=Hero+Phone+Image"
              alt="Kính Cường Lực iPhone" class="img-fluid" style="max-height: 350px;">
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
                <input class="form-check-input" type="checkbox" id="typeGlass" value="Kính Cường Lực"
                  v-model="selectedTypes">
                <label class="form-check-label text-secondary" for="typeGlass">Kính Cường Lực <span
                    class="text-muted">(22)</span></label>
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

    <hr class="my-5 opacity-25">
    <div class="container-fluid px-4 px-xl-5 mt-5 pt-4 text-center">
      <h2 class="fw-bold display-6 text-dark mb-5" style="letter-spacing: -1px;">Tìm Chiếc Ốp Lưng Yêu Thích Tiếp Theo Của Bạn</h2>
      <div class="row g-0 justify-content-center">
        <div class="col-md-3 border-end border-light-subtle px-3" v-for="(caseItem, index) in cases" :key="index"
          :class="{ 'border-end-0': index === 3 }">
          <div style="height: 150px;" class="d-flex justify-content-center align-items-center mb-4">
            <img :src="caseItem.img" class="img-fluid" style="max-height: 100%; object-fit: contain;">
          </div>
          <h5 class="fw-bold text-dark">{{ caseItem.name }}</h5>
          <p class="small text-secondary mb-2" v-html="caseItem.desc"></p>
          <p class="small text-dark fw-medium mb-4">{{ caseItem.thinness }}</p>
          <button class="btn w-100 rounded-pill fw-bold text-dark mb-5"
            style="background-color: #e4f0ef; font-size: 0.85rem;">
            Mua {{ caseItem.name }}
          </button>
          <div class="text-start mb-5">
            <div class="mb-4">
              <div class="text-center small fw-bold mb-2 text-dark" style="letter-spacing: 1px; font-size: 0.7rem;">
                ĐỘ DÀY</div>
              <div class="slider-track">
                <div class="slider-thumb" :style="{ left: caseItem.thicknessVal }"></div>
              </div>
            </div>
            <div class="mb-4">
              <div class="text-center small fw-bold mb-2 text-dark" style="letter-spacing: 1px; font-size: 0.7rem;">
                TRỌNG LƯỢNG
              </div>
              <div class="slider-track">
                <div class="slider-thumb" :style="{ left: caseItem.weightVal }"></div>
              </div>
            </div>
            <div class="mb-4">
              <div class="text-center small fw-bold mb-2 text-dark" style="letter-spacing: 1px; font-size: 0.7rem;">
                MỨC BẢO VỆ</div>
              <div class="slider-track">
                <div class="slider-thumb" :style="{ left: caseItem.protectionVal }"></div>
              </div>
            </div>
          </div>
          <div class="text-center">
            <p class="small text-info-emphasis fw-bold text-decoration-underline mb-2" style="font-size: 0.75rem;">
              HOÀN HẢO
              CHO NHỮNG AI:</p>
            <ul class="list-unstyled small text-secondary lh-sm" style="font-size: 0.8rem;">
              <li v-for="(bullet, bIndex) in caseItem.bullets" :key="bIndex" class="mb-2" v-html="bullet"></li>
            </ul>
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
          Kính Cường Lực LATRA là sự lựa chọn bảo vệ màn hình tối ưu và cao cấp nhất dành cho iPhone.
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
import { type Product, addToCart, allProducts } from '@/store'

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

// BỘ LỌC DÒNG MÁY
const phoneModels = ref([
  { name: 'iPhone 17 Pro Max', count: 1 }, { name: 'iPhone 17 Pro', count: 1 },
  { name: 'iPhone 17 Air', count: 1 }, { name: 'iPhone 17', count: 1 },
  { name: 'iPhone 16 Pro Max', count: 2 }, { name: 'iPhone 16 Pro', count: 1 },
  { name: 'iPhone 16 Plus', count: 1 }, { name: 'iPhone 16e', count: 1 },
  { name: 'iPhone 16', count: 1 }, { name: 'iPhone 15 Pro Max', count: 1 },
  { name: 'iPhone 15 Pro', count: 1 }, { name: 'iPhone 15 Plus', count: 1 },
  { name: 'iPhone 15', count: 1 }, { name: 'iPhone 14 Pro Max', count: 1 },
  { name: 'iPhone 14 Pro', count: 1 }, { name: 'iPhone 14 Plus', count: 1 },
  { name: 'iPhone 14', count: 1 }
])

const visiblePhoneModels = computed(() => showAllModels.value ? phoneModels.value : phoneModels.value.slice(0, 10))

// BỘ LỌC TÍNH NĂNG ĐÃ VIỆT HÓA
const features = ref([
  { name: 'Độ Cứng 9H', count: 25 }, { name: 'Viền Silicone', count: 25 },
  { name: 'Thiết Kế 3D', count: 25 }, { name: 'Độ Nét HD', count: 25 },
  { name: 'Chống Bám Bẩn', count: 25 }, { name: 'Chống Vân Tay', count: 25 }
])

// DỮ LIỆU SẢN PHẨM IPHONE TĨNH CHO TRANG NÀY (Đã Việt Hóa Theo Store)
const products = computed(() => {
  return allProducts.filter(p => 
    p.type === 'Kính Cường Lực' && p.models.some(m => m.includes('iPhone'))
  )
})

const filteredAndSortedProducts = computed(() => {
  let result = products.value
  if (selectedTypes.value.length > 0) result = result.filter(p => selectedTypes.value.includes(p.type))
  if (selectedModels.value.length > 0) result = result.filter(p => p.models.some(m => selectedModels.value.includes(m)))
  if (selectedFeatures.value.length > 0) result = result.filter(p => p.features.some(f => selectedFeatures.value.includes(f)))
  
  // HÀM SORT ĐÃ ĐƯỢC VIỆT HÓA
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

const cases = ref([
  { name: 'Ốp Lưng Siêu Mỏng', desc: 'Mỏng Nhất Thị Trường', thinness: 'Độ Mỏng 0.02in', img: 'https://via.placeholder.com/100x200/ffffff/212529?text=Green+Case', thicknessVal: '10%', weightVal: '10%', protectionVal: '30%', bullets: ['Muốn chống xước nhưng không làm cộm máy', 'Yêu thích cảm giác cầm máy trần', 'Sống theo phong cách tối giản, tinh tế'] },
  { name: 'Ốp Lưng Từ Tính', desc: 'Mỏng Nhẹ,<br>Hỗ Trợ Magsafe', thinness: 'Độ Mỏng 0.06in', img: 'https://via.placeholder.com/100x200/ffffff/212529?text=Blue+Case', thicknessVal: '20%', weightVal: '25%', protectionVal: '45%', bullets: ['Sử dụng sạc và phụ kiện Magsafe', 'Muốn sạc không dây hít nam châm', 'Cần lực hút từ tính mạnh mẽ, bền bỉ'] },
  { name: 'Ốp Lưng Chống Sốc', desc: 'Bảo Vệ Toàn Diện Nhất', thinness: 'Độ Mỏng 0.07in', img: 'https://via.placeholder.com/100x200/ffffff/212529?text=White+Case', thicknessVal: '70%', weightVal: '65%', protectionVal: '95%', bullets: ['Muốn <u>bảo vệ khi rơi từ 3 mét</u> mà không quá dày', 'Cần độ bám tốt và bảo vệ viền ở nơi dễ va đập', 'Quan tâm đến sự thon gọn và an toàn ngang nhau'] },
  { name: 'Ốp Lưng Linh Hoạt', desc: 'Mềm Dẻo & Êm Ái Nhất', thinness: 'Độ Mỏng 0.05in', img: 'https://via.placeholder.com/100x200/ffffff/212529?text=Clear+Case', thicknessVal: '30%', weightVal: '30%', protectionVal: '50%', bullets: ["Thích khoe vẻ đẹp thiết kế gốc của điện thoại", 'Thích ốp tháo lắp dễ dàng mà vẫn ôm sát', "Thích chất liệu mềm mại, cầm chắc tay"] }
])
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
  opacity: 0; /* Ẩn ảnh chính đi khi hover */
}

.product-card .hover-img {
  opacity: 0;
  transition: opacity 0.3s ease;
}

.product-card:hover .hover-img {
  opacity: 1; /* Hiện ảnh số 2 lên khi hover */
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

.slider-track {
  width: 80%;
  margin: 0 auto;
  height: 6px;
  background-color: #fff;
  border: 1px solid #000;
  border-radius: 4px;
  position: relative;
}

.slider-thumb {
  width: 25px;
  height: 6px;
  background-color: #000;
  border-radius: 4px;
  position: absolute;
  top: -1px;
}

.cursor-pointer {
  cursor: pointer;
}

.cursor-pointer:hover {
  opacity: 0.8;
}
</style>