// 🔙 Go back to the previous page (Cart)
function goBack() {
  history.back();
}

// 🧾 Place Order Function
function placeOrder() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const address = document.getElementById("address").value.trim();
  const city = document.getElementById("city").value.trim();
  const zip = document.getElementById("zip").value.trim();

  if (!name || !email || !address || !city || !zip) {
    alert("⚠ Please fill out all required billing fields.");
    return;
  }

  const payment = document.querySelector('input[name="payment"]:checked');
  if (!payment) {
    alert("⚠ Please select a payment method.");
    return;
  }

  if (payment.value === "credit") {
    const card = document.getElementById("card").value.trim();
    const expiry = document.getElementById("expiry").value.trim();
    const cvv = document.getElementById("cvv").value.trim();

    if (!card || !expiry || !cvv) {
      alert("⚠ Please enter your complete card information.");
      return;
    }
  }

  alert("🎉 Order placed successfully!");

  setTimeout(() => {
    // 🔥 Redirect to exit.html instead of index.html
    window.location.href = "exit.html"; 
  }, 1200);
}