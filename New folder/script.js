const BOOKS = [
  { id: 1, title: "Nhà Giả Kim", author: "Paulo Coelho", category: "Văn học", price: 89000 },
  { id: 2, title: "Tư Duy Nhanh Và Chậm", author: "Daniel Kahneman", category: "Tâm lý", price: 185000 },
  { id: 3, title: "Clean Code", author: "Robert C. Martin", category: "Công nghệ", price: 240000 },
  { id: 4, title: "Tuổi Trẻ Đáng Giá Bao Nhiêu", author: "Rosie Nguyễn", category: "Kỹ năng", price: 95000 },
  { id: 5, title: "Cây Cam Ngọt Của Tôi", author: "José Mauro de Vasconcelos", category: "Văn học", price: 108000 },
  { id: 6, title: "Thiết Kế Hệ Thống Quy Mô Lớn", author: "Alex Xu", category: "Công nghệ", price: 215000 }
];

let selectedCategory = "Tất cả";
let cart = [];

const bookListEl = document.getElementById("book-list");
const filtersEl = document.getElementById("category-filters");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const cartCountEl = document.getElementById("cart-count");
const checkoutBtn = document.getElementById("checkout-btn");
const checkoutMsgEl = document.getElementById("checkout-message");

function formatVND(amount) {
  return amount.toLocaleString("vi-VN") + "₫";
}

function renderFilters() {
  const categories = ["Tất cả", ...new Set(BOOKS.map((b) => b.category))];
  filtersEl.innerHTML = "";

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn ${cat === selectedCategory ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      selectedCategory = cat;
      renderFilters();
      renderBooks();
    });
    filtersEl.appendChild(btn);
  });
}

function renderBooks() {
  const filtered =
    selectedCategory === "Tất cả"
      ? BOOKS
      : BOOKS.filter((b) => b.category === selectedCategory);

  bookListEl.innerHTML = filtered
    .map(
      (book) => `
      <article class="book-card">
        <div>
          <span class="book-category">${book.category}</span>
          <h3 class="book-title">${book.title}</h3>
          <p class="book-author">${book.author}</p>
        </div>
        <div class="book-bottom">
          <span class="book-price">${formatVND(book.price)}</span>
          <button class="btn-add" type="button" onclick="addToCart(${book.id})">Thêm vào giỏ</button>
        </div>
      </article>
    `
    )
    .join("");
}

function addToCart(bookId) {
  checkoutMsgEl.textContent = "";
  const book = BOOKS.find((b) => b.id === bookId);
  if (!book) return;

  const existing = cart.find((item) => item.id === bookId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...book, qty: 1 });
  }
  renderCart();
}

function changeQty(bookId, delta) {
  const idx = cart.findIndex((item) => item.id === bookId);
  if (idx === -1) return;

  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  renderCart();
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = formatVND(totalPrice);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="cart-empty">Chưa có cuốn sách nào trong giỏ.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-title">${item.title}</div>
          <div class="cart-item-sub">${formatVND(item.price)} x ${item.qty}</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" type="button" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" type="button" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    checkoutMsgEl.textContent = "Vui lòng chọn ít nhất một cuốn sách trước khi đặt hàng.";
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  checkoutMsgEl.textContent = `Đã ghi nhận đơn mẫu (${formatVND(total)}). Cảm ơn bạn!`;
  cart = [];
  renderCart();
});

renderFilters();
renderBooks();
renderCart();