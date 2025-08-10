let cart = JSON.parse(localStorage.getItem('cart')) || [];
let cartCount = 0;
let totalPrice = 0;

const buttons = document.querySelectorAll('.btn');
const cartCountElement = document.getElementById('cart-count');
const cartItemsList = document.getElementById('cart-items');
const clearButton = document.getElementById('clear-cart');
const totalPriceElement = document.getElementById('total-price');
const checkoutButton = document.getElementById('checkout');
const checkoutMessage = document.getElementById('checkout-message');

// Render saved cart on load
function renderCart() {
  cartItemsList.innerHTML = '';
  cartCount = 0;
  totalPrice = 0;

  cart.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `${item.name} x${item.quantity} - R${item.price * item.quantity} 
      <button class="remove-item">❌</button>`;
    cartItemsList.appendChild(li);

    li.querySelector('.remove-item').addEventListener('click', () => {
      cart = cart.filter(i => i.name !== item.name);
      saveCart();
      renderCart();
    });

    cartCount += item.quantity;
    totalPrice += item.price * item.quantity;
  });

  cartCountElement.textContent = cartCount;
  totalPriceElement.textContent = `Total: R${totalPrice}`;
}

// Save to localStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const productCard = button.parentElement;
    const productName = productCard.querySelector('.product-name').textContent;
    const productPrice = parseFloat(button.getAttribute('data-price'));

    const existingItem = cart.find(item => item.name === productName);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({ name: productName, price: productPrice, quantity: 1 });
    }

    saveCart();
    renderCart();
  });
});

clearButton.addEventListener('click', () => {
  cart = [];
  saveCart();
  renderCart();
  checkoutMessage.textContent = "";
});

checkoutButton.addEventListener('click', () => {
  if (cart.length === 0) {
    checkoutMessage.textContent = "Your cart is empty!";
  } else {
    checkoutMessage.textContent = `Thank you for your purchase! Total: R${totalPrice}`;
  }
});

// Initial load
renderCart();

const buyNowButtons = document.querySelectorAll('.buy-now');

buyNowButtons.forEach(button => {
  button.addEventListener('click', () => {
    const productCard = button.parentElement;
    const productName = productCard.querySelector('.product-name').textContent;
    const productPrice = parseFloat(button.getAttribute('data-price'));
    const quantity = parseInt(productCard.querySelector('.quantity').value);
    const total = productPrice * quantity;

    alert(`You are buying now:\n${productName} x${quantity} for R${total}\n\nThank you for your purchase!`);
  });
});

const productModal = document.getElementById("productModal");
const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalDescription = document.getElementById("modalDescription");
const modalStockCount = document.getElementById("modalStockCount");
const modalPriceValue = document.getElementById("modalPriceValue");
const modalAddToCart = document.getElementById("modalAddToCart");
const closeModalBtn = document.querySelector(".close");

// For demo: array of product details
const productData = {
  "Mazoe orange": {
    description: "A refreshing blackberry drink. Perfect for hot days.",
    stock: 15,
    price: 25.99,
    image: "images/mazoe orange crush.jpeg"
  },
  // Add more products if needed
};

document.querySelectorAll(".product-img").forEach(img => {
  img.addEventListener("click", () => {
    const productName = img.nextElementSibling.textContent.trim();
    const data = productData[productName];

    modalName.textContent = productName;
    modalDescription.textContent = data.description;
    modalStockCount.textContent = data.stock;
    modalPriceValue.textContent = data.price.toFixed(2);
    modalImage.src = data.image;

    productModal.style.display = "block";

    // Optional: set add to cart button data
    modalAddToCart.setAttribute("data-name", productName);
    modalAddToCart.setAttribute("data-price", data.price);
  });
});

closeModalBtn.addEventListener("click", () => {
  productModal.style.display = "none";
});

// Add to cart from modal
modalAddToCart.addEventListener("click", () => {
  const productName = modalAddToCart.getAttribute("data-name");
  const productPrice = parseFloat(modalAddToCart.getAttribute("data-price"));

  // You can reuse your existing add-to-cart logic here
  // Example:
  cartCount++;
  cartCountElement.textContent = cartCount;

  const li = document.createElement("li");
  li.innerHTML = `${productName} - R${productPrice} <button class="remove-item">❌</button>`;
  cartItemsList.appendChild(li);

  li.querySelector(".remove-item").addEventListener("click", () => {
    cartItemsList.removeChild(li);
    cartCount--;
    totalPrice -= productPrice;
    cartCountElement.textContent = cartCount;
    totalPriceElement.textContent = `Total: R${totalPrice.toFixed(2)}`;
  });

  totalPrice += productPrice;
  totalPriceElement.textContent = `Total: R${totalPrice.toFixed(2)}`;

  productModal.style.display = "none";
});

// Get modal elements
const modal = document.getElementById('productModal');
const closeBtn = document.querySelector('.close');

// Modal content elements

const modalPrice = document.getElementById('modalProductPrice');
const modalStock = document.getElementById('modalProductStock');
const modalDesc = document.getElementById('modalProductDescription');

// Add click event to product images
document.querySelectorAll('.product-img').forEach(img => {
  img.addEventListener('click', function() {
    modalName.textContent = this.dataset.name;
    modalPrice.textContent =` Price: R${this.dataset.price}`;
    modalStock.textContent = `In Stock: ${this.dataset.stock}`;
    modalDesc.textContent = this.dataset.description;

    modal.style.display = 'block';
  });
});

// Close modal
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Close when clicking outside modal
window.addEventListener('click', e => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});