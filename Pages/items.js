// ✅ items.js - Full working script for WeaponCart / GameItems page
document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ items.js loaded successfully");

  // === BACK BUTTON FUNCTIONALITY ===
  const backBtn = document.getElementById("backBtn");

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      // ✅ Option 1: Safest way — go to the previous page (works in all setups)
      window.history.back();

      // ✅ Option 2: Direct link to your main page (uncomment and adjust if needed)
      // Example setups:
      // window.location.href = "index.html";          // if same folder
      // window.location.href = "../index.html";       // if one folder above
      // window.location.href = "../../index.html";    // if two folders above
    });
  } else {
    console.error("❌ Back button not found!");
  }

  // === (OPTIONAL) CART OR PAGE LOGIC ===
  // If your page also handles cart items, you can safely add it below.
  // Example setup if you already have a cart:
  const cartItemsContainer = document.querySelector(".cart-items");
  const cartTotalElem = document.getElementById("cart-total");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Display items in cart
  function renderCart() {
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";
    cart.forEach((item, index) => {
      const itemElem = document.createElement("div");
      itemElem.classList.add("cart-item");
      itemElem.innerHTML = `
        <div class="item-name">${item.name}</div>
        <div class="item-price">$${item.price}</div>
        <button class="remove-btn" data-index="${index}">Remove</button>
      `;
      cartItemsContainer.appendChild(itemElem);
    });

    // Update total
    if (cartTotalElem) {
      const total = cart.reduce((sum, item) => sum + item.price, 0);
      cartTotalElem.textContent = `$${total.toFixed(2)}`;
    }

    // Save cart
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  // Handle remove button
  if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", (e) => {
      if (e.target.classList.contains("remove-btn")) {
        const index = e.target.dataset.index;
        cart.splice(index, 1);
        renderCart();
      }
    });
  }

  // Initial render
  renderCart();
});