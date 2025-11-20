// 🛒 VIEWCART.JS — Smart Back Button + Basic Interactions
document.addEventListener("DOMContentLoaded", () => {
  const backButton = document.querySelector(".back-button");

  // 🧭 BACK BUTTON — Go to the last visited page
  if (backButton) {
    backButton.addEventListener("click", () => {
      if (document.referrer) {
        // If there's a previous page in history, go back
        window.history.back();
      } else {
        // If user came directly, fallback to main page
        window.location.href = "main.html"; // ← change if your main page has a different name
      }
    });
  }

  // 💳 Confirm Order
  const confirmBtn = document.querySelector(".confirm-btn");
  if (confirmBtn) {
    confirmBtn.addEventListener("click", () => {
      alert("✅ Redirecting to checkout page...");
      window.location.href = "checkout.html"; // change if needed
    });
  }

  // 🔄 Refresh Button
  const refreshBtn = document.querySelector(".refresh-button");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", () => {
      location.reload();
    });
  }

  // ⚙️ Quantity & Price Controls
  const cartItems = document.querySelectorAll(".cart-item");

  function updateTotals() {
    let subtotal = 0;
    cartItems.forEach((item) => {
      const priceElem = item.querySelector(".item-price");
      const qtyInput = item.querySelector("input");
      const totalElem = item.querySelector(".item-total");

      const price = parseFloat(priceElem.textContent.replace("$", "")) || 0;
      const qty = parseInt(qtyInput.value) || 1;
      const total = price * qty;

      totalElem.textContent = `$${total.toFixed(2)}`;
      subtotal += total;
    });

    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    document.getElementById("subtotal").textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById("tax").textContent = `$${tax.toFixed(2)}`;
    document.getElementById("total").textContent = `$${total.toFixed(2)}`;
  }

  // ➕ / ➖ Buttons
  cartItems.forEach((item) => {
    const minusBtn = item.querySelectorAll(".qty-btn")[0];
    const plusBtn = item.querySelectorAll(".qty-btn")[1];
    const qtyInput = item.querySelector("input");

    minusBtn.addEventListener("click", () => {
      if (qtyInput.value > 1) qtyInput.value--;
      updateTotals();
    });
    plusBtn.addEventListener("click", () => {
      qtyInput.value++;
      updateTotals();
    });
    qtyInput.addEventListener("input", updateTotals);
  });

  // 🗑 Remove Item
  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".cart-item").remove();
      updateTotals();
    });
  });

  updateTotals();
});