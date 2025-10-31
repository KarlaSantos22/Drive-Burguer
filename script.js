let cart = JSON.parse(localStorage.getItem('cart')) || [];
let total = cart.reduce((sum, item) => sum + item.price, 0);

function addToCart(item, price) {
  cart.push({ item, price });
  total += price;
  saveCart();
  updateCart();
}

function removeFromCart(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  saveCart();
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');
  cartItems.innerHTML = '';

  cart.forEach((product, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${product.item} - € ${product.price.toFixed(2)} 
      <button class="remove-btn" onclick="removeFromCart(${index})">Remover</button>
    `;
    cartItems.appendChild(li);
  });

  cartTotal.textContent = total.toFixed(2);
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

document.getElementById('finalizar').addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Seu carrinho está vazio!');
    return;
  }
  window.location.href = 'checkout.html';
});

updateCart();
