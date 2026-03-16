import { ref, computed, watch } from 'vue'

export interface Product {
  id: number;
  title: string;
  price: number;
  oldPrice: number;
  type: string;
  models: string[];
  features: string[];
  img1: string;
  img2: string;
}

export interface CartItem extends Product {
  cartQuantity: number;
}

// 1. ĐỌC DỮ LIỆU TỪ LOCAL STORAGE
const savedCart = localStorage.getItem('my_shopping_cart')
export const cart = ref<CartItem[]>(savedCart ? JSON.parse(savedCart) : [])

// 2. TỰ ĐỘNG LƯU VÀO LOCAL STORAGE MỖI KHI GIỎ HÀNG THAY ĐỔI
watch(cart, (newCartData) => {
  localStorage.setItem('my_shopping_cart', JSON.stringify(newCartData))
}, { deep: true })

// Các hàm xử lý giỏ hàng
export const addToCart = (product: Product, qty: number = 1) => {
  const existingItem = cart.value.find(item => item.id === product.id)
  if (existingItem) {
    existingItem.cartQuantity += qty
  } else {
    cart.value.push({ ...product, cartQuantity: qty })
  }
}

export const removeFromCart = (id: number) => {
  cart.value = cart.value.filter(item => item.id !== id)
}

export const updateCartQuantity = (id: number, change: number) => {
  const item = cart.value.find(item => item.id === id)
  if (item) {
    item.cartQuantity += change
    if (item.cartQuantity <= 0) {
      removeFromCart(id)
    }
  }
}

// Tính toán tự động cho giỏ hàng
export const cartTotal = computed(() => cart.value.reduce((total, item) => total + (item.price * item.cartQuantity), 0))
export const cartItemCount = computed(() => cart.value.reduce((total, item) => total + item.cartQuantity, 0))
export const progressPercentage = computed(() => {
  const maxGoal = 71;
  let percent = (cartTotal.value / maxGoal) * 100;
  return percent > 100 ? 100 : percent;
})


// 3. DANH SÁCH TOÀN BỘ SẢN PHẨM (ĐÃ VIỆT HÓA 100%)
export const allProducts: Product[] = [
  // ================= APPLE IPHONE (22 Sản phẩm) =================
  { id: 1, title: 'Kính Cường Lực iPhone 17 Pro Max', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['iPhone 17 Pro Max'], features: ['Độ Cứng 9H', 'Độ Nét HD', 'Chống Bám Bẩn'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i17_PRO_MAX_GLS_01.jpg?v=1752684883&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i17_PRO_MAX_GLS_02.jpg?v=1752684883&width=1620' },
  { id: 2, title: 'Kính Cường Lực iPhone 17 Pro', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['iPhone 17 Pro'], features: ['Độ Cứng 9H', 'Độ Nét HD', 'Viền Silicone'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i17_PRO_MAX_GLS_01.jpg?v=1752684883&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i17_PRO_MAX_GLS_02.jpg?v=1752684883&width=1620' },
  { id: 3, title: 'Kính Cường Lực iPhone 17 Air', price: 35.00, oldPrice: 40.00, type: 'Kính Cường Lực', models: ['iPhone 17 Air'], features: ['Độ Nét HD', 'Thiết Kế 3D', 'Chống Vân Tay'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i17_PRO_MAX_GLS_01.jpg?v=1752684883&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i17_PRO_MAX_GLS_02.jpg?v=1752684883&width=1620' },
  { id: 4, title: 'Kính Cường Lực iPhone 17', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['iPhone 17'], features: ['Độ Cứng 9H', 'Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i17_PRO_MAX_GLS_01.jpg?v=1752684883&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i17_PRO_MAX_GLS_02.jpg?v=1752684883&width=1620' },

  // --- Dòng iPhone 16 ---
  { id: 5, title: 'Kính Cường Lực iPhone 16 Pro Max [Hộp 2 Miếng]', price: 39.00, oldPrice: 60.00, type: 'Kính Cường Lực', models: ['iPhone 16 Pro Max'], features: ['Độ Cứng 9H', 'Độ Nét HD', 'Viền Silicone'], img1: 'https://int.buypeel.com/cdn/shop/files/product-2pack_glass_i15_promax_black_05.jpg?v=1712845954&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_i15_plus_black_02.jpg?v=1738944335&width=1620' },
  { id: 6, title: 'Kính Cường Lực iPhone 16 Pro Max [Hộp 2 miếng]', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['iPhone 16 Pro Max'], features: ['Độ Cứng 9H', 'Chống Vân Tay'], img1: 'https://int.buypeel.com/cdn/shop/files/product-2pack_glass_i15_promax_black_05.jpg?v=1712845954&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_i15_plus_black_02.jpg?v=1738944335&width=1620' },
  { id: 7, title: 'Kính Cường Lực iPhone 16 Pro [Hộp 2 miếng]', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['iPhone 16 Pro'], features: ['Độ Nét HD', 'Chống Bám Bẩn'], img1: 'https://int.buypeel.com/cdn/shop/files/product-2pack_glass_i15_promax_black_05.jpg?v=1712845954&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_i15_plus_black_02.jpg?v=1738944335&width=1620' },
  { id: 8, title: 'Kính Cường Lực iPhone 16 Plus [Hộp 2 miếng]', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['iPhone 16 Plus'], features: ['Độ Cứng 9H', 'Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/product-2pack_glass_i15_promax_black_05.jpg?v=1712845954&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_i15_plus_black_02.jpg?v=1738944335&width=1620' },
  { id: 9, title: 'Kính Cường Lực iPhone 16e', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['iPhone 16e'], features: ['Độ Nét HD', 'Chống Vân Tay'], img1: 'https://int.buypeel.com/cdn/shop/files/iPhone16_ScreenProtector_01.jpg?v=1738944335&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_i15_plus_black_02.jpg?v=1738944335&width=1620' },
  { id: 10, title: 'Kính Cường Lực iPhone 16', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['iPhone 16'], features: ['Độ Cứng 9H'], img1: 'https://int.buypeel.com/cdn/shop/files/iPhone16_ScreenProtector_01.jpg?v=1738944335&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_i15_plus_black_02.jpg?v=1738944335&width=1620' },

  // --- Dòng iPhone 15 ---
  { id: 11, title: 'Kính Cường Lực iPhone 15 Pro Max [Hộp 2 miếng]', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['iPhone 15 Pro Max'], features: ['Độ Cứng 9H', 'Thiết Kế 3D'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_i15_plus_black_02.jpg?v=1738944335&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_i15_promax_black_03.jpg?v=1712845954&width=1620' },
  { id: 12, title: 'Kính Cường Lực iPhone 15 Pro [Hộp 2 miếng]', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['iPhone 15 Pro'], features: ['Độ Nét HD', 'Viền Silicone'], img1: 'https://int.buypeel.com/cdn/shop/files/product-2pack_glass_i15_plus_black_05.jpg?v=1712844952&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_i15_pro_black_02.jpg?v=1712844952&width=1620' },
  { id: 13, title: 'Kính Cường Lực iPhone 15 Plus', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['iPhone 15 Plus'], features: ['Độ Cứng 9H', 'Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_i15_plus_black_01.jpg?v=1712696183&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_i15_plus_black_02.jpg?v=1738944335&width=1620' },
  { id: 14, title: 'Kính Cường Lực iPhone 15', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['iPhone 15'], features: ['Chống Bám Bẩn'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_i15_plus_black_01.jpg?v=1712696183&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_i15_plus_black_02.jpg?v=1738944335&width=1620' },

  // --- Dòng iPhone 14 ---
  { id: 15, title: 'Kính Cường Lực iPhone 14 Pro Max', price: 24.00, oldPrice: 30.00, type: 'Kính Cường Lực', models: ['iPhone 14 Pro Max'], features: ['Độ Cứng 9H'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_i14_promax_01.jpg?v=1719600042&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_i14_promax_02.jpg?v=1719600042&width=1620' },
  { id: 16, title: 'Kính Cường Lực iPhone 14 Pro', price: 24.00, oldPrice: 30.00, type: 'Kính Cường Lực', models: ['iPhone 14 Pro'], features: ['Độ Nét HD', 'Chống Vân Tay'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_i14_promax_01.jpg?v=1719600042&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_i14_promax_02.jpg?v=1719600042&width=1620' },
  { id: 17, title: 'Kính Cường Lực iPhone 14 Plus', price: 24.00, oldPrice: 30.00, type: 'Kính Cường Lực', models: ['iPhone 14 Plus'], features: ['Độ Cứng 9H'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_i14_promax_01.jpg?v=1719600042&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_i14_promax_02.jpg?v=1719600042&width=1620' },
  { id: 18, title: 'Kính Cường Lực iPhone 14', price: 24.00, oldPrice: 30.00, type: 'Kính Cường Lực', models: ['iPhone 14'], features: ['Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_i14_promax_01.jpg?v=1719600042&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_i14_promax_02.jpg?v=1719600042&width=1620' },

  // ================= SAMSUNG GALAXY =================
  { id: 101, title: 'Kính Cường Lực Galaxy S26 Ultra', price: 35.00, oldPrice: 40.00, type: 'Kính Cường Lực', models: ['Galaxy S26 Ultra'], features: ['Độ Cứng 9H', 'Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/S26ULTRA-GlassScreenProtectorsnoCallouts_01.jpg?v=1772041757&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/S26ULTRA-GlassScreenProtectorsnoCallouts_02.jpg?v=1772041757&width=1620' },
  { id: 102, title: 'Kính Cường Lực Galaxy S26 Plus', price: 35.00, oldPrice: 40.00, type: 'Kính Cường Lực', models: ['Galaxy S26 Plus'], features: ['Độ Cứng 9H'], img1: 'https://int.buypeel.com/cdn/shop/files/S26ULTRA-GlassScreenProtectorsnoCallouts_01.jpg?v=1772041757&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/S26ULTRA-GlassScreenProtectorsnoCallouts_02.jpg?v=1772041757&width=1620' },
  { id: 103, title: 'Kính Cường Lực Galaxy S26', price: 35.00, oldPrice: 40.00, type: 'Kính Cường Lực', models: ['Galaxy S26'], features: ['Vừa Vặn Tuyệt Đối'], img1: 'https://int.buypeel.com/cdn/shop/files/S26ULTRA-GlassScreenProtectorsnoCallouts_01.jpg?v=1772041757&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/S26ULTRA-GlassScreenProtectorsnoCallouts_02.jpg?v=1772041757&width=1620' },
  { id: 104, title: 'Kính Cường Lực Galaxy S25 Ultra', price: 35.00, oldPrice: 40.00, type: 'Kính Cường Lực', models: ['Galaxy S25 Ultra'], features: ['Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/S25-ULTRA---Glass-Screen-Protectors-Callouts_template-01.png?v=1737493987&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/S25-ULTRA---Glass-Screen-Protectors-Callouts_template-02.png?v=1737493987&width=1620' },
  { id: 105, title: 'Kính Cường Lực Galaxy S25+', price: 35.00, oldPrice: 40.00, type: 'Kính Cường Lực', models: ['Galaxy S25+'], features: ['Độ Cứng 9H'], img1: 'https://int.buypeel.com/cdn/shop/files/S25-ULTRA---Glass-Screen-Protectors-Callouts_template-01.png?v=1737493987&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/S25-ULTRA---Glass-Screen-Protectors-Callouts_template-02.png?v=1737493987&width=1620' },
  { id: 106, title: 'Kính Cường Lực Galaxy S25', price: 35.00, oldPrice: 40.00, type: 'Kính Cường Lực', models: ['Galaxy S25'], features: ['Vừa Vặn Tuyệt Đối'], img1: 'https://int.buypeel.com/cdn/shop/files/S25-ULTRA---Glass-Screen-Protectors-Callouts_template-01.png?v=1737493987&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/S25-ULTRA---Glass-Screen-Protectors-Callouts_template-02.png?v=1737493987&width=1620' },
  { id: 107, title: 'Kính Cường Lực Galaxy S24 Ultra [Gói 2 miếng]', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['Galaxy S24 Ultra'], features: ['Độ Cứng 9H', 'Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/product-2pack_glass_s24_black_05.jpg?v=1712841390&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product-2pack_glass_s24_black_01.jpg?v=1712841390&width=1620' },
  { id: 108, title: 'Kính Cường Lực Galaxy S24+ [Gói 2 miếng]', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['Galaxy S24+'], features: ['Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/product-2pack_glass_s24_black_05.jpg?v=1712841390&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product-2pack_glass_s24_black_01.jpg?v=1712841390&width=1620' },
  { id: 109, title: 'Kính Cường Lực Galaxy S24', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['Galaxy S24'], features: ['Vừa Vặn Tuyệt Đối'], img1: 'https://int.buypeel.com/cdn/shop/files/product-2pack_glass_s24_ultra_black_05.jpg?v=1712841397&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product-2pack_glass_s24_ultra_black_02.jpg?v=1712775152&width=1620' },
  { id: 110, title: 'Kính Cường Lực Galaxy S23 Ultra', price: 24.00, oldPrice: 29.00, type: 'Kính Cường Lực', models: ['Galaxy S23 Ultra'], features: ['Độ Cứng 9H'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_s23_01.jpg?v=1719601101&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_s23_02.jpg?v=1719601101&width=1620' },
  { id: 111, title: 'Kính Cường Lực Galaxy S23+', price: 24.00, oldPrice: 29.00, type: 'Kính Cường Lực', models: ['Galaxy S23+'], features: ['Chống Bám Bẩn'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_s23_01.jpg?v=1719601101&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_s23_02.jpg?v=1719601101&width=1620' },
  { id: 112, title: 'Kính Cường Lực Galaxy S23', price: 24.00, oldPrice: 29.00, type: 'Kính Cường Lực', models: ['Galaxy S23'], features: ['Vừa Vặn Tuyệt Đối'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_s23_ultra_01.jpg?v=1719601124&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_s23_ultra_02.jpg?v=1719601124&width=1620' },

  // ================= GOOGLE PIXEL =================
  { id: 201, title: 'Kính Cường Lực Pixel 10 Pro XL', price: 35.00, oldPrice: 40.00, type: 'Kính Cường Lực', models: ['Pixel 10 Pro XL'], features: ['Độ Cứng 9H'], img1: 'https://int.buypeel.com/cdn/shop/files/GooglePixel10ProXL.jpg?v=1765904032&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/GooglePixel10ProXL-2.jpg?v=1765904032&width=1620' },
  { id: 202, title: 'Kính Cường Lực Pixel 10 Pro', price: 35.00, oldPrice: 40.00, type: 'Kính Cường Lực', models: ['Pixel 10 Pro'], features: ['Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/Google_Pixel_10_Pro-2.jpg?v=1765903523&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/Google_Pixel_10_Pro-3.jpg?v=1765903523&width=1620' },
  { id: 203, title: 'Kính Cường Lực Pixel 10', price: 35.00, oldPrice: 40.00, type: 'Kính Cường Lực', models: ['Pixel 10'], features: ['Vừa Vặn Tuyệt Đối'], img1: 'https://int.buypeel.com/cdn/shop/files/GooglePixel10.jpg?v=1765903309&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/GooglePixel10_2.jpg?v=1765903309&width=1620' },
  { id: 204, title: 'Kính Cường Lực Pixel 9 Pro XL', price: 35.00, oldPrice: 40.00, type: 'Kính Cường Lực', models: ['Pixel 9 Pro XL'], features: ['Độ Cứng 9H'], img1: 'https://int.buypeel.com/cdn/shop/files/Pixel9PROXL_ScreenProtectors01.png?v=1728073455&width=1620', img2: 'https://via.placeholder.com/300x300/e8e8e8/495057?text=Hover' },
  { id: 205, title: 'Kính Cường Lực Pixel 9 Pro', price: 35.00, oldPrice: 40.00, type: 'Kính Cường Lực', models: ['Pixel 9 Pro'], features: ['Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/Pixel9PRO_ScreenProtectors01.png?v=1728073325&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/Pixel9PROXL_ScreenProtectors02_Callouts.png?v=1728073465&width=1620' },
  { id: 206, title: 'Kính Cường Lực Pixel 9', price: 35.00, oldPrice: 40.00, type: 'Kính Cường Lực', models: ['Pixel 9'], features: ['Vừa Vặn Tuyệt Đối'], img1: 'https://int.buypeel.com/cdn/shop/files/Pixel9PRO_ScreenProtectors01.png?v=1728073325&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/Pixel9PROXL_ScreenProtectors02_Callouts.png?v=1728073465&width=1620' },
  { id: 207, title: 'Kính Cường Lực Pixel 8 Pro', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['Pixel 8 Pro'], features: ['Chống Bám Bẩn'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_p8_pro_01.png?v=1719600750&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/Pixel9PROXL_ScreenProtectors02_Callouts.png?v=1728073465&width=1620' },
  { id: 208, title: 'Kính Cường Lực Pixel 8', price: 29.00, oldPrice: 35.00, type: 'Kính Cường Lực', models: ['Pixel 8'], features: ['Độ Cứng 9H'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_p8_pro_01.png?v=1719600750&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/Pixel9PROXL_ScreenProtectors02_Callouts.png?v=1728073465&width=1620' },
  { id: 209, title: 'Kính Cường Lực Pixel 7 Pro', price: 25.00, oldPrice: 30.00, type: 'Kính Cường Lực', models: ['Pixel 7 Pro'], features: ['Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_p7_pro_01.jpg?v=1719600350&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_p7_pro_02.jpg?v=1719600350&width=1620' },
  { id: 210, title: 'Kính Cường Lực Pixel 7', price: 25.00, oldPrice: 30.00, type: 'Kính Cường Lực', models: ['Pixel 7'], features: ['Vừa Vặn Tuyệt Đối'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_p7_01.jpg?v=1719600326&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_p7_02.jpg?v=1719600326&width=1620' },
  { id: 211, title: 'Kính Cường Lực Pixel 7a', price: 25.00, oldPrice: 30.00, type: 'Kính Cường Lực', models: ['Pixel 7a'], features: ['Độ Cứng 9H'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_p7a_01.jpg?v=1719600378&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_p7a_02.jpg?v=1719600378&width=1620' },
  { id: 212, title: 'Kính Cường Lực Pixel 6 Pro', price: 20.00, oldPrice: 25.00, type: 'Kính Cường Lực', models: ['Pixel 6 Pro'], features: ['Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_p6_pro_01.jpg?v=1719600295&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_p6_pro_02.jpg?v=1719600296&width=1620' },
  { id: 213, title: 'Kính Cường Lực Pixel 6', price: 20.00, oldPrice: 25.00, type: 'Kính Cường Lực', models: ['Pixel 6'], features: ['Vừa Vặn Tuyệt Đối'], img1: 'https://int.buypeel.com/cdn/shop/files/product_glass_p6_01.jpg?v=1719600265&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_glass_p6_02.jpg?v=1719600265&width=1620' },

  // ================= APPLE IPHONE PRIVACY =================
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
  { id: 312, title: 'Kính Chống Nhìn Trộm iPhone 14 Pro', price: 25.00, oldPrice: 30.00, type: 'Kính Chống Nhìn Trộm', models: ['iPhone 14 Pro'], features: ['Độ Nét HD', 'Chống Vân Tay'], img1: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_01.png?v=1725580049&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/product_i16_PLS_GLS_PRV_02.png?v=1725580048&width=1620' },

  // ================= SAMSUNG PRIVACY =================
  { id: 401, title: 'Kính Chống Nhìn Trộm Galaxy S26 Ultra', price: 39.00, oldPrice: 45.00, type: 'Kính Chống Nhìn Trộm', models: ['Galaxy S26 Ultra', 'Galaxy S26 Plus', 'Galaxy S26', 'Galaxy S25 Ultra', 'Galaxy S25+', 'Galaxy S25'], features: ['Chống Nhìn Trộm 28°', 'Độ Cứng 9H'], img1: 'https://int.buypeel.com/cdn/shop/files/S26ULTRA-PRIVACYGlassScreenProtectorsnoCallouts_01.jpg?v=1772044195&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/S26ULTRA-PRIVACYGlassScreenProtectorsnoCallouts_02.jpg?v=1772044195&width=1620' },
  { id: 401, title: 'Kính Chống Nhìn Trộm Galaxy S26 Plus', price: 39.00, oldPrice: 45.00, type: 'Kính Chống Nhìn Trộm', models: ['Galaxy S26 Ultra', 'Galaxy S26 Plus', 'Galaxy S26', 'Galaxy S25 Ultra', 'Galaxy S25+', 'Galaxy S25'], features: ['Chống Nhìn Trộm 28°', 'Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/S26ULTRA-PRIVACYGlassScreenProtectorsnoCallouts_01.jpg?v=1772044195&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/S26ULTRA-PRIVACYGlassScreenProtectorsnoCallouts_02.jpg?v=1772044195&width=1620' },
  { id: 401, title: 'Kính Chống Nhìn Trộm Galaxy S25 Ultra', price: 39.00, oldPrice: 45.00, type: 'Kính Chống Nhìn Trộm', models: ['Galaxy S26 Ultra', 'Galaxy S26 Plus', 'Galaxy S26', 'Galaxy S25 Ultra', 'Galaxy S25+', 'Galaxy S25'], features: ['Chống Nhìn Trộm 28°', 'Vừa Vặn Tuyệt Đối', 'Độ Nét HD'], img1: 'https://int.buypeel.com/cdn/shop/files/S25-ULTRA---Glass-Screen-Protectors-Callouts_template-01_d807ba76-bbce-441c-a03a-2f492583fa98.png?v=1737495260&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/S25-ULTRA---Glass-Screen-Protectors-Callouts_template-02_37a9aa60-2d47-4f30-b4ee-d3f75fb5d4b5.png?v=1737495260&width=1620' },
  { id: 40, title: 'Kính Chống Nhìn Trộm Galaxy S25+', price: 35.00, oldPrice: 40.00, type: 'Kính Chống Nhìn Trộm', models: ['Galaxy S24 Ultra', 'Galaxy S24+', 'Galaxy S24', 'Galaxy S23 Ultra', 'Galaxy S23+', 'Galaxy S23'], features: ['Chống Nhìn Trộm 28°', 'Độ Nét HD', 'Chống Bám Bẩn'], img1: 'https://int.buypeel.com/cdn/shop/files/S25-ULTRA---Glass-Screen-Protectors-Callouts_template-01_d807ba76-bbce-441c-a03a-2f492583fa98.png?v=1737495260&width=1620', img2: 'https://int.buypeel.com/cdn/shop/files/S25-ULTRA---Glass-Screen-Protectors-Callouts_template-02_37a9aa60-2d47-4f30-b4ee-d3f75fb5d4b5.png?v=1737495260&width=1620' }
]