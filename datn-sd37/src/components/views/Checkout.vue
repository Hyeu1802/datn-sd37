<template>
    <div class="checkout-page bg-white"
        style="min-height: 100vh; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">

        <header
            class="checkout-header w-100 bg-white border-bottom py-4 px-4 px-lg-5 d-flex justify-content-between align-items-center">
            <div class="d-none d-md-block" style="width: 30px;"></div>

            <a href="/" class="text-decoration-none">
                <h2 class="fw-bold fs-3 text-dark" style="letter-spacing: 3px; font-family: Arial, sans-serif;">LATRA
                </h2>
            </a>

            <router-link to="/cart" class="text-dark text-decoration-none position-relative">
                <i class="bi bi-bag fs-4"></i>
                <span v-if="cartItemCount > 0"
                    class="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-dark"
                    style="font-size: 0.65rem; padding: 4px 6px;">
                    {{ cartItemCount }}
                </span>
            </router-link>
        </header>

        <div class="row g-0">

            <div class="col-lg-7 bg-white d-flex justify-content-lg-end pt-4 pt-lg-5 px-3 px-lg-5 pb-5">
                <div class="checkout-form-container" style="max-width: 600px; width: 100%;">

                    <div class="text-center mb-4">
                        <span class="text-secondary" style="font-size: 0.85rem;">Thanh toán nhanh</span>
                        <div class="d-flex gap-2 mt-2">
                            <button class="btn flex-grow-1 text-white fw-bold py-2 rounded-2 border-0"
                                style="background-color: #5a31f4;">shop</button>
                            <button class="btn flex-grow-1 fw-bold py-2 rounded-2 border-0"
                                style="background-color: #ffc439; color: #003087;">PayPal</button>
                            <button class="btn flex-grow-1 text-white fw-bold py-2 rounded-2 border-0 bg-dark"><i
                                    class="bi bi-google"></i> Pay</button>
                        </div>
                    </div>

                    <div class="d-flex align-items-center mb-4">
                        <hr class="flex-grow-1 m-0 opacity-25">
                        <span class="px-3 text-secondary" style="font-size: 0.85rem;">HOẶC</span>
                        <hr class="flex-grow-1 m-0 opacity-25">
                    </div>

                    <div class="d-flex justify-content-between align-items-end mb-3">
                        <h5 class="fw-bold text-dark m-0 fs-5">Thông tin liên hệ</h5>
                        <a href="#" class="text-dark text-decoration-none text-decoration-underline-hover"
                            style="font-size: 0.85rem;">Đăng nhập</a>
                    </div>
                    <div class="mb-4">
                        <input type="email" class="form-control custom-input mb-3" placeholder="Email">
                        <div class="form-check d-flex align-items-center gap-2">
                            <input class="form-check-input m-0 custom-checkbox" type="checkbox" id="news" checked>
                            <label class="form-check-label text-dark" for="news" style="font-size: 0.85rem;">Gửi cho tôi
                                tin tức và các ưu đãi</label>
                        </div>
                    </div>

                    <h5 class="fw-bold text-dark mb-3 fs-5">Giao hàng</h5>
                    <div class="row g-3 mb-4">
                        <div class="col-12 relative-select">
                            <label class="floating-label">Quốc gia/Khu vực</label>
                            <select class="form-select custom-input pt-4 pb-2 text-dark fw-medium">
                                <option selected>Việt Nam</option>
                                <option>Hoa Kỳ</option>
                            </select>
                        </div>
                        <div class="col-md-6"><input type="text" class="form-control custom-input"
                                placeholder="Họ (tùy chọn)"></div>
                        <div class="col-md-6"><input type="text" class="form-control custom-input"
                                placeholder="Tên"></div>
                        <div class="col-12"><input type="text" class="form-control custom-input" placeholder="Địa chỉ">
                        </div>
                        <div class="col-12"><input type="text" class="form-control custom-input"
                                placeholder="Căn hộ, số phòng, v.v. (tùy chọn)"></div>
                        <div class="col-md-6"><input type="text" class="form-control custom-input" placeholder="Thành phố / Tỉnh">
                        </div>
                        <div class="col-md-6"><input type="text" class="form-control custom-input"
                                placeholder="Mã bưu chính (tùy chọn)"></div>
                        <div class="col-12 position-relative">
                            <input type="text" class="form-control custom-input" placeholder="Số điện thoại">
                            <i class="bi bi-question-circle position-absolute text-muted"
                                style="top: 50%; right: 15px; transform: translateY(-50%);"></i>
                        </div>
                    </div>

                    <h5 class="fw-bold text-dark mb-1 fs-5">Thanh toán</h5>
                    <p class="text-secondary mb-3" style="font-size: 0.85rem;">Tất cả giao dịch đều được bảo mật và
                        mã hóa.</p>
                    <button class="btn btn-dark w-100 py-3 fw-bold fs-5 mb-4 rounded-2"
                        style="background-color: #000;">Thanh toán ngay</button>

                    <div class="border-top pt-3 d-flex gap-3 flex-wrap mb-5">
                        <a href="#" class="text-dark text-decoration-none text-decoration-underline-hover"
                            style="font-size: 0.75rem;">Chính sách hoàn tiền</a>
                        <a href="#" class="text-dark text-decoration-none text-decoration-underline-hover"
                            style="font-size: 0.75rem;">Vận chuyển</a>
                        <a href="#" class="text-dark text-decoration-none text-decoration-underline-hover"
                            style="font-size: 0.75rem;">Chính sách bảo mật</a>
                        <a href="#" class="text-dark text-decoration-none text-decoration-underline-hover"
                            style="font-size: 0.75rem;">Điều khoản dịch vụ</a>
                    </div>

                </div>
            </div>

            <div class="col-lg-5 border-start border-light-subtle d-flex justify-content-lg-start summary-column">
                <div class="order-summary-container p-4 p-lg-5" style="max-width: 450px; width: 100%;">

                    <div class="mb-4 pt-2">
                        <div v-for="item in cart" :key="item.id" class="d-flex align-items-center mb-3">
                            <div class="position-relative flex-shrink-0 me-3" style="width: 64px; height: 64px;">
                                <div
                                    class="bg-white border border-dark-subtle rounded-2 d-flex justify-content-center align-items-center h-100 p-1 position-relative overflow-hidden">
                                    <img :src="item.img1" class="img-fluid mix-blend-multiply"
                                        style="max-height: 100%;">
                                    <div class="position-absolute w-100 h-100 top-0 start-0"
                                        style="background-color: rgba(0,0,0,0.03);"></div>
                                </div>
                                <span
                                    class="position-absolute top-0 start-100 translate-middle badge rounded-circle text-white d-flex justify-content-center align-items-center"
                                    style="width: 22px; height: 22px; font-size: 0.75rem; background-color: rgba(114,114,114,0.9); z-index: 2;">
                                    {{ item.cartQuantity }}
                                </span>
                            </div>

                            <div class="flex-grow-1 pe-3">
                                <h6 class="text-dark fw-medium mb-1 lh-sm" style="font-size: 0.85rem;">{{ item.title }}
                                </h6>
                                <div class="text-secondary small cursor-pointer" style="font-size: 0.75rem;"
                                    data-bs-toggle="offcanvas" data-bs-target="#globalCartSidebar">Sửa đổi</div>
                            </div>
                            <div class="fw-medium text-dark small" style="font-size: 0.9rem;">${{ (item.price *
                                item.cartQuantity).toFixed(2) }}</div>
                        </div>
                    </div>

                    <div class="d-flex gap-2 mb-4">
                        <input type="text" class="form-control custom-input flex-grow-1 bg-white"
                            placeholder="Mã giảm giá hoặc thẻ quà tặng">
                        <button class="btn fw-medium border-0 rounded-2"
                            style="background-color: #ededed; color: #a1a1a1; padding: 0 20px;">Áp dụng</button>
                    </div>

                    <div class="mb-3 d-flex flex-column gap-2">
                        <div class="d-flex justify-content-between small text-dark"><span>Tạm tính</span><span
                                class="fw-medium">${{ cartTotal.toFixed(2) }}</span></div>
                        <div class="d-flex justify-content-between small text-dark"><span>Phí vận chuyển <i
                                    class="bi bi-question-circle text-muted"></i></span><span
                                class="text-secondary">Nhập địa chỉ giao hàng</span></div>
                    </div>

                    <div
                        class="d-flex justify-content-between align-items-center mt-4 pt-3 border-top border-dark-subtle">
                        <span class="text-dark fs-5 fw-medium">Tổng cộng</span>
                        <span class="fs-4 fw-bold text-dark d-flex align-items-center gap-2"><span
                                class="text-secondary fw-normal" style="font-size: 0.8rem;">USD</span>${{
                            cartTotal.toFixed(2) }}</span>
                    </div>

                </div>
            </div>

        </div>
    </div>
</template>

<script setup lang="ts">
import { cart, cartTotal, cartItemCount } from '@/store' 
</script>

<style scoped>
.checkout-header {
    position: sticky;
    top: 0;
    z-index: 10;
}

.custom-input {
    padding: 0.85rem 1rem;
    border: 1px solid #d9d9d9;
    border-radius: 5px;
    font-size: 0.9rem;
    box-shadow: none !important;
    transition: all 0.2s;
}

.custom-input:focus {
    border-color: #000;
    box-shadow: 0 0 0 2px #000 !important;
    outline: none;
}

.custom-input::placeholder {
    color: #737373;
}

.relative-select {
    position: relative;
}

.floating-label {
    position: absolute;
    top: 6px;
    left: 1rem;
    font-size: 0.7rem;
    color: #737373;
    z-index: 1;
}

.custom-checkbox,
.custom-radio {
    width: 1.2rem;
    height: 1.2rem;
    border-color: #d9d9d9;
    cursor: pointer;
}

.custom-checkbox:checked,
.custom-radio:checked {
    background-color: #000;
    border-color: #000;
}

.text-decoration-underline-hover:hover {
    text-decoration: underline !important;
}

.mix-blend-multiply {
    mix-blend-mode: multiply;
}

.cursor-pointer {
    cursor: pointer;
}

.cursor-pointer:hover {
    text-decoration: underline;
    color: #000 !important;
}

@media (min-width: 992px) {
    .summary-column {
        background-color: #f5f5f5;
        position: sticky;
        top: 0;
        height: 100vh;
        overflow-y: auto;
    }

    .checkout-form-container {
        padding-right: 5%;
    }
}

@media (max-width: 991px) {
    .checkout-page .row {
        flex-direction: column-reverse;
    }

    .summary-column {
        background-color: #f5f5f5;
        border-start: none !important;
        border-bottom: 1px solid #dee2e6;
    }

    .order-summary-container {
        margin: 0 auto;
    }
}
</style>