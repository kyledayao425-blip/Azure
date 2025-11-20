// WeaponCart button
const weaponCartBtn = document.querySelector(".store-name");
const cartDropdown = document.querySelector(".cart-dropdown");
const cartItemsContainer = document.querySelector(".cart-items");
const cartTotalElem = document.getElementById("cart-total");

let cart = [];

// Toggle cart dropdown
weaponCartBtn.addEventListener("click", () => {
  cartDropdown.style.display = cartDropdown.style.display === "flex" ? "none" : "flex";
});

// Add to Cart buttons
const addButtons = document.querySelectorAll(".row button, .rec-info button");

addButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const productBox = btn.closest(".box, .long-box, .rec-box");
    const name = productBox.querySelector("h3") 
                 ? productBox.querySelector("h3").textContent
                 : productBox.querySelector("img").alt;
    const price = productBox.querySelector("p") 
                  ? parseFloat(productBox.querySelector("p").textContent.replace('$', ''))
                  : 9.99;

    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price, qty: 1 });
    }
    renderCart();
    cartDropdown.style.display = "flex"; // show cart automatically
  });
});

// Render cart items
function renderCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <span>${item.name} x${item.qty}</span>
      <span>$${(item.price * item.qty).toFixed(2)}</span>
      <button data-index="${index}">X</button>
    `;
    cartItemsContainer.appendChild(div);
  });

  cartTotalElem.textContent = total.toFixed(2);

  const removeBtns = cartItemsContainer.querySelectorAll("button");
  removeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const index = btn.getAttribute("data-index");
      cart.splice(index, 1);
      renderCart();
    });
  });
}