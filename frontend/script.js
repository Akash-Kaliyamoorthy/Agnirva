// frontend/script.js
const API = "http://localhost:5000/api";

const productList = document.getElementById("productList");
const cartList = document.getElementById("cartList");
const cartSidebar = document.getElementById("cartSidebar");
const toggleCartBtn = document.getElementById("toggleCartBtn");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

toggleCartBtn.addEventListener("click", () => {
  cartSidebar.classList.toggle("hidden");
});

// Load products
fetch(`${API}/products`)
  .then(r => r.json())
  .then(data => {
    data.forEach(p => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <p><strong>$${p.price}</strong></p>
        <button class="btn primary" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}">Add to Cart</button>
      `;
      productList.appendChild(card);
    });

    // Delegate add to cart clicks
    productList.addEventListener("click", (e) => {
      if (e.target.matches("button[data-id]")) {
        const { id, name, price } = e.target.dataset;
        addToCart({ id: Number(id), name, price: Number(price) });
      }
    });
  })
  .catch(err => console.error("Failed to load products:", err));

function refreshCartUI(items){
  cartList.innerHTML = "";
  let total = 0;
  items.forEach(item => {
    total += item.price;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <span>${item.name}</span>
      <span>$${item.price}</span>
      <button class="btn" data-remove="${item.id}">Remove</button>
    `;
    cartList.appendChild(row);
  });
  cartCount.textContent = items.length;
  cartTotal.textContent = total.toFixed(2);
}

function loadCart(){
  fetch(`${API}/cart`)
    .then(r => r.json())
    .then(refreshCartUI)
    .catch(err => console.error("Failed to load cart:", err));
}

function addToCart(item){
  fetch(`${API}/cart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item)
  })
    .then(r => r.json())
    .then(() => loadCart())
    .catch(err => console.error("Failed to add to cart:", err));
}

cartList.addEventListener("click", (e) => {
  if (e.target.matches("button[data-remove]")) {
    const id = e.target.getAttribute("data-remove");
    fetch(`${API}/cart/${id}`, { method: "DELETE" })
      .then(r => r.json())
      .then(() => loadCart());
  }
});

checkoutBtn.addEventListener("click", () => {
  fetch(`${API}/cart`).then(r => r.json()).then(items => {
    const total = items.reduce((s, x) => s + x.price, 0);
    return fetch(`${API}/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cart: items, total })
    });
  })
  .then(r => r.json())
  .then(data => {
    alert(`Order placed! Order ID: ${data.orderId}\nTotal: $${data.total}`);
    loadCart();
  })
  .catch(err => console.error("Checkout failed:", err));
});

// Initial cart load
loadCart();
