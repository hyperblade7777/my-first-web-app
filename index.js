let cart = [];


// ADD TO CART
function addToCart(name, price) {

  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      name: name,
      price: price,
      quantity: 1
    });
  }

  updateCart();

  // Small visual feedback
  document.getElementById("cartCount").textContent = getCartCount();
}


// GET TOTAL NUMBER OF ITEMS
function getCartCount() {

  return cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

}


// UPDATE CART
function updateCart() {

  const cartItems = document.getElementById("cartItems");

  cartItems.innerHTML = "";

  if (cart.length === 0) {

    cartItems.innerHTML = `
      <p style="text-align:center; padding:40px 0; color:#777;">
        Your cart is empty 🛒
      </p>
    `;

  } else {

    cart.forEach((item, index) => {

      const div = document.createElement("div");

      div.className = "cart-item";

      div.innerHTML = `

        <div class="cart-item-info">

          <h4>${item.name}</h4>

          <p>₦${(item.price * item.quantity).toLocaleString()}</p>

        </div>

        <div class="quantity">

          <button onclick="changeQuantity(${index}, -1)">
            −
          </button>

          <span>${item.quantity}</span>

          <button onclick="changeQuantity(${index}, 1)">
            +
          </button>

        </div>

      `;

      cartItems.appendChild(div);

    });

  }

  calculateTotal();

  document.getElementById("cartCount").textContent = getCartCount();

}


// CHANGE QUANTITY
function changeQuantity(index, amount) {

  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();

}


// CALCULATE TOTAL
function calculateTotal() {

  const total = cart.reduce((sum, item) => {

    return sum + item.price * item.quantity;

  }, 0);

  document.getElementById("cartTotal").textContent =
    "₦" + total.toLocaleString();

}


// OPEN CART
function openCart() {

  updateCart();

  document.getElementById("cartOverlay").style.display = "flex";

}


// CLOSE CART
function closeCart() {

  document.getElementById("cartOverlay").style.display = "none";

}


// GO TO CHECKOUT
function goToCheckout() {

  if (cart.length === 0) {

    alert("Please add something to your cart first.");

    return;
  }

  closeCart();

  document.getElementById("order").scrollIntoView({
    behavior: "smooth"
  });

}


// PLACE ORDER
document
  .getElementById("orderForm")
  .addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {

      alert("Please add food to your cart before placing your order.");

      return;
    }

    const name =
      document.getElementById("customerName").value;

    const total =
      cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
      }, 0);

    document.getElementById("successMessage").textContent =
      `Thank you ${name}! Your order worth ₦${total.toLocaleString()} has been received and will be prepared shortly.`;

    document.getElementById("successPopup").style.display = "flex";

    // Clear cart
    cart = [];

    updateCart();

    document.getElementById("orderForm").reset();

  });


// CLOSE SUCCESS POPUP
function closeSuccess() {

  document.getElementById("successPopup").style.display = "none";

}


// CLOSE CART WHEN CLICKING OUTSIDE
document
  .getElementById("cartOverlay")
  .addEventListener("click", function(event) {

    if (event.target === this) {
      closeCart();
    }

  });