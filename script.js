// Location button (keep this!)
document.getElementById("set-location").addEventListener("click", () => {
  alert("Location feature coming soon!");
});

// ✅ Declare once
let cartItems = [];
let totalPrice = 0;

// ✅ Final version of addToCart
function addToCart(itemName, itemPrice) {
  cartItems.push({ name: itemName, price: itemPrice });
  totalPrice += itemPrice;
  updateCartDisplay();
  renderCartPanel(); // updates the panel with new items
}

// ✅ Updates the cart summary in the navbar
function updateCartDisplay() {
  const cartSummary = document.getElementById('cart-summary');
  if (cartSummary) {
    cartSummary.textContent = `🛒 Items: ${cartItems.length} | ₹${totalPrice}`;
  }
}

// ✅ Updates the cart popup panel
function renderCartPanel() {
  const cartList = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');
  cartList.innerHTML = '';

  cartItems.forEach((item, index) => {
    const li = document.createElement('li');
    li.innerHTML = `${item.name} - ₹${item.price} <span onclick="removeItem(${index})" style="cursor:pointer; color:red;">❌</span>`;
    cartList.appendChild(li);
  });

  cartTotal.textContent = `Total: ₹${totalPrice}`;
}

// ✅ Removes one item from cart
function removeItem(index) {
  totalPrice -= cartItems[index].price;
  cartItems.splice(index, 1);
  updateCartDisplay();
  renderCartPanel();
}

// ✅ Clears the cart
function clearCart() {
  cartItems = [];
  totalPrice = 0;
  updateCartDisplay();
  renderCartPanel();
}

// ✅ Show/Hide cart panel
function openCart() {
  document.getElementById('cart-panel').style.display = 'block';
}

function closeCart() {
  document.getElementById('cart-panel').style.display = 'none';
}
