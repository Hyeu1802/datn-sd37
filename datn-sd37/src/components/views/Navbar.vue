<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-white border-bottom py-3 custom-navbar">
    <div class="container-fluid px-4 px-lg-5 position-relative">

      <a href="/" class="navbar-brand me-5 d-flex align-items-center text-decoration-none">
        <span class="fw-bold fs-3 text-dark" style="letter-spacing: 3px; font-family: Arial, sans-serif;">LATRA</span>
      </a>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNavDropdown">
        <ul class="navbar-nav mx-auto gap-2 gap-lg-4">
          <li class="nav-item dropdown"><a class="nav-link dropdown-toggle text-dark fw-medium" href="#"
              data-bs-toggle="dropdown">Ốp Lưng</a></li>

          <li class="nav-item dropdown position-static">
            <a class="nav-link dropdown-toggle text-dark fw-medium custom-active-link" href="#"
              id="screenProtectionMegaMenu" data-bs-toggle="dropdown" data-bs-auto-close="outside">
              Bảo Vệ Màn Hình
            </a>
            <div class="dropdown-menu w-100 shadow-sm border-0 border-top mt-0 py-5 rounded-0 custom-mega-menu"
              aria-labelledby="screenProtectionMegaMenu">
              <div class="container">
                <div class="row w-100 g-4">
                  
                  <div class="col-md-3">
                    <h6 class="fw-bold mb-4 fs-6">Kính Cường Lực</h6>
                    <ul class="list-unstyled custom-menu-list">
                      <li class="mb-3">
                        <router-link to="/iphone-protectors" class="text-dark text-decoration-none" @click="closeMegaMenu">Apple iPhone</router-link>
                      </li>
                      <li class="mb-3">
                        <router-link to="/samsung-protectors" class="text-primary text-decoration-none" @click="closeMegaMenu">
                          Samsung Galaxy <span class="badge bg-primary rounded-pill ms-2" style="font-size: 0.65rem;">MỚI</span>
                        </router-link>
                      </li>
                      <li class="mb-3">
                        <router-link to="/pixel-protectors" class="text-dark text-decoration-none" @click="closeMegaMenu">Google Pixel</router-link>
                      </li>
                      <li class="mb-3">
                        <router-link to="/shop-all" class="text-dark text-decoration-none fw-bold" @click="closeMegaMenu">Xem Tất Cả &rarr;</router-link>
                      </li>
                    </ul>
                  </div>

                  <div class="col-md-3">
                    <h6 class="fw-bold mb-4 fs-6">Kính Chống Nhìn Trộm</h6>
                    <ul class="list-unstyled custom-menu-list">
                      <li class="mb-3">
                        <router-link to="/iphone-privacy-protectors" class="text-dark text-decoration-none" @click="closeMegaMenu">Apple iPhone</router-link>
                      </li>
                      <li class="mb-3">
                        <router-link to="/samsung-privacy-protectors" class="text-primary text-decoration-none" @click="closeMegaMenu">
                          Samsung Galaxy <span class="badge bg-primary rounded-pill ms-2" style="font-size: 0.65rem;">MỚI</span>
                        </router-link>
                      </li>
                      <li class="mb-3">
                        <router-link to="/shop-all-privacy-protectors" class="text-dark text-decoration-none fw-bold" @click="closeMegaMenu">Xem Tất Cả &rarr;</router-link>
                      </li>
                    </ul>
                  </div>

                  <div class="col-md-3">
                    <router-link to="/shop-all" class="text-decoration-none" @click="closeMegaMenu">
                      <div class="card border border-light-subtle rounded-4 overflow-hidden h-100 custom-card">
                        <div class="w-100 d-flex justify-content-center align-items-center" style="background-color: #eeeeee; height: 210px;">
                          <img src="https://int.buypeel.com/cdn/shop/files/glass-nav-679cedcc966d0.png?v=1739606973&width=1100" alt="Kính Cường Lực" class="img-fluid mix-blend-multiply p-4" style="max-height: 100%; object-fit: contain;">
                        </div>
                        <div class="card-body bg-white d-flex justify-content-between align-items-center p-3 gap-2">
                          <h6 class="fw-bold mb-0 text-dark text-start lh-base">Kính Cường Lực<br>Trong Suốt</h6>
                          <button class="btn rounded-circle flex-shrink-0 d-flex justify-content-center align-items-center icon-btn" style="background-color: #e8e8e8; width: 42px; height: 42px; border: none;">
                            <i class="bi bi-arrow-up-right text-dark"></i>
                          </button>
                        </div>
                      </div>
                    </router-link>
                  </div>

                  <div class="col-md-3">
                    <router-link to="/shop-all-privacy-protectors" class="text-decoration-none" @click="closeMegaMenu">
                      <div class="card border border-light-subtle rounded-4 overflow-hidden h-100 custom-card">
                        <div class="w-100 d-flex justify-content-center align-items-center" style="background-color: #eeeeee; height: 210px;">
                          <img src="https://int.buypeel.com/cdn/shop/files/privacy-nav-679cef897e1b4.png?v=1739606974&width=1100" alt="Kính Chống Nhìn Trộm" class="img-fluid mix-blend-multiply p-4" style="max-height: 100%; object-fit: contain;">
                        </div>
                        <div class="card-body bg-white d-flex justify-content-between align-items-center p-3 gap-2">
                          <h6 class="fw-bold mb-0 text-dark text-start lh-base">Kính Cường Lực<br>Chống Nhìn Trộm</h6>
                          <button class="btn rounded-circle flex-shrink-0 d-flex justify-content-center align-items-center icon-btn" style="background-color: #e8e8e8; width: 42px; height: 42px; border: none;">
                            <i class="bi bi-arrow-up-right text-dark"></i>
                          </button>
                        </div>
                      </div>
                    </router-link>
                  </div>

                </div>
              </div>
            </div>
          </li>
          <li class="nav-item dropdown"><a class="nav-link dropdown-toggle text-dark fw-medium" href="#"
              data-bs-toggle="dropdown">Sạc</a></li>
          <li class="nav-item dropdown"><a class="nav-link dropdown-toggle text-dark fw-medium" href="#"
              data-bs-toggle="dropdown">Phụ Kiện</a></li>
          <li class="nav-item dropdown"><a class="nav-link dropdown-toggle text-dark fw-medium" href="#"
              data-bs-toggle="dropdown">Giới Thiệu</a></li>
        </ul>
      </div>

      <div class="d-none d-lg-flex align-items-center gap-4 ms-auto">
        <a href="#" class="text-dark text-decoration-none"><i class="bi bi-search fs-5"></i></a>
        <a href="#" class="text-dark text-decoration-none"><i class="bi bi-person fs-5"></i></a>

        <a href="#" @click.prevent class="text-dark text-decoration-none position-relative" data-bs-toggle="offcanvas"
          data-bs-target="#globalCartSidebar">
          <i class="bi bi-cart2 fs-5"></i>
          <span v-if="cartItemCount > 0"
            class="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-danger"
            style="font-size: 0.65rem; padding: 4px 6px;">
            {{ cartItemCount }}
          </span>
        </a>
      </div>

    </div>
  </nav>
</template>

<script setup lang="ts">
import { cartItemCount } from '@/store'

const closeMegaMenu = () => {
  const megaMenuToggle = document.getElementById('screenProtectionMegaMenu')
  if (megaMenuToggle && megaMenuToggle.classList.contains('show')) {
    megaMenuToggle.click()
  }
}
</script>

<style scoped>
.custom-navbar { font-family: 'Inter', -apple-system, sans-serif; z-index: 1040;}
.nav-link { font-size: 0.95rem; }
@media (min-width: 992px) { .navbar-nav { gap: 1.5rem !important; } }
.dropdown-toggle::after {
  display: inline-block; margin-left: 0.255em; vertical-align: 0.255em; content: "";
  border-top: 0.3em solid; border-right: 0.3em solid transparent; border-bottom: 0; border-left: 0.3em solid transparent;
}
.nav-link.show { border: 1px solid #0d6efd; color: #0d6efd !important; padding-left: 1rem !important; padding-right: 1rem !important; border-radius: 2px; }

/* Ép Mega Menu trượt phía trên nội dung */
.custom-mega-menu { position: absolute !important; top: 100%; left: 0; right: 0; width: 100% !important; background-color: #ffffff; z-index: 9999 !important; }

.custom-menu-list a { text-decoration: none !important; }
.custom-menu-list a:hover { text-decoration: underline !important; text-underline-offset: 4px; }
.custom-card { transition: transform 0.2s ease, box-shadow 0.2s ease; cursor: pointer; }
.custom-card:hover { transform: translateY(-4px); box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08); }
.icon-btn { transition: background-color 0.2s ease; }
.custom-card:hover .icon-btn { background-color: #dcdcdc !important; }
.mix-blend-multiply { mix-blend-mode: multiply; }
.cursor-pointer { cursor: pointer; }
</style>