// Static product data with images
const products = [
  { id: 1, name: "Laptop", price: 800, image: "download1.jpeg"},
  { id: 2, name: "Smartphone", price: 500, image: "download 2.jpeg"},
  { id: 3, name: "Headphones", price: 100, image: "download 3.jpeg" },
  { id: 4, name: "Keyboard", price: 50, image: "download4.jpeg" },
  { id: 5, name: "Mouse", price: 30, image: "download.jpeg" }
];

let cart = [];

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const searchBar = document.getElementById("searchBar");

// Render products
function renderProducts(filter = "") {
  productList.innerHTML = "";
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(filter.toLowerCase())
  );
  filteredProducts.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="product-info">
        <strong>${product.name}</strong><br>
        $${product.price}
      </div>
      <button onclick="addToCart(${product.id})">Add</button>
    `;
    productList.appendChild(div);
  });
}

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  renderCart();
}

// Remove from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

// Render cart
function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <span>${item.name} - $${item.price}</span>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItems.appendChild(div);
  });
  totalPrice.textContent = total;
}

// Search functionality
searchBar.addEventListener("input", (e) => {
  renderProducts(e.target.value);
});

// Initial render
renderProducts();
