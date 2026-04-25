"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // --- DOM Elements ---
  const cartBtn = document.getElementById("cartBtn");
  const cartModal = document.getElementById("cartModal");
  const closeCartBtn = document.getElementById("closeCart");
  const cartItemsContainer = document.getElementById("cartItems");
  const cartCountElement = document.getElementById("cartCount");
  const cartTotalElement = document.getElementById("cartTotal");
  const addToCartButtons = document.querySelectorAll(".add-to-cart");
  const subscribeForm = document.getElementById("subscribeForm");
  const formMessage = document.getElementById("formMessage");

  // State
  let cart = [];

  // --- Cart Logic ---

  function openCart() {
    cartModal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    cartModal.classList.remove("active");
    document.body.style.overflow = "";
  }

  function addToCart(product) {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    openCart(); // Автоматически открываем корзину при добавлении
  }

  function removeFromCart(id) {
    cart = cart.filter((item) => item.id !== id);
    updateCartUI();
  }

  function updateCartUI() {
    // Counter
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalCount;

    // List
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <i class="fa-solid fa-basket-shopping"></i>
                    <p>В корзине пока пусто</p>
                </div>`;
    } else {
      cart.forEach((item) => {
        const itemElement = document.createElement("div");
        itemElement.classList.add("cart-item");
        // Генерируем картинку на основе названия для примера
        const imgUrl = `https://placehold.co/100x100/f5f5f5/111?text=${item.name.split(" ")[0]}`;

        itemElement.innerHTML = `
                    <img src="${imgUrl}" alt="${item.name}">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">${item.price.toLocaleString()} ₽ x ${item.quantity}</div>
                        <button class="cart-item-remove" onclick="window.removeFromCart(${item.id})">Удалить</button>
                    </div>
                `;
        cartItemsContainer.appendChild(itemElement);
      });
    }

    // Total
    const totalPrice = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    cartTotalElement.textContent = totalPrice.toLocaleString() + " ₽";
  }

  window.removeFromCart = removeFromCart;

  // --- Event Listeners ---

  cartBtn.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);

  cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) closeCart();
  });

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      // Предотвращаем всплытие, чтобы не кликать по карточке (если будет ссылка)
      e.stopPropagation();

      const btn = e.currentTarget;
      const product = {
        id: parseInt(btn.dataset.id),
        name: btn.dataset.name,
        price: parseInt(btn.dataset.price),
      };
      addToCart(product);
    });
  });

  // --- Newsletter Form ---
  subscribeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = subscribeForm.querySelector('input[type="email"]');

    if (emailInput.value) {
      formMessage.textContent = "Спасибо! Вы подписаны.";
      emailInput.value = "";
      setTimeout(() => (formMessage.textContent = ""), 3000);
    }
  });

  // --- Scroll Animations (Intersection Observer) ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // Анимировать только один раз
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll(
    ".fade-in, .fade-in-left, .fade-in-right",
  );
  animatedElements.forEach((el) => observer.observe(el));
});
