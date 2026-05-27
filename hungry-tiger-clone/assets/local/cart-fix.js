(function () {
  const product = {
    name: "Tikka Masala Sauce",
    price: 6.99,
    image: "assets/local/cart-product.avif",
  };

  const storageKey = "hungryTigerCartQty";
  const money = (value) => `$ ${value.toFixed(2)} USD`;

  function ready(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
    } else {
      callback();
    }
  }

  ready(function () {
    const cartBox = document.querySelector(".cart_box");
    if (!cartBox) return;

    const openLink = cartBox.querySelector(".cart_button, [data-node-type='commerce-cart-open-link']");
    const container = cartBox.querySelector(".cart_container");
    const form = cartBox.querySelector(".w-commerce-commercecartform");
    const empty = cartBox.querySelector(".empty_cart");
    const list = cartBox.querySelector(".cart-list");
    const subtotalValue = cartBox.querySelector(".total_price .price_txt, .w-commerce-commercecartordervalue.price_txt");
    const closeLink = cartBox.querySelector(".close_icon, [data-node-type='commerce-cart-close-link']");
    const checkout = cartBox.querySelector(".checkout_button");

    if (!container || !form || !list) return;

    cartBox.classList.add("is-local-cart");

    let qty = Math.max(0, Number(localStorage.getItem(storageKey) || 0) || 0);

    if (openLink && !openLink.querySelector(".cart_count")) {
      const count = document.createElement("span");
      count.className = "cart_count";
      count.setAttribute("aria-label", "Cart item count");
      openLink.appendChild(count);
    }

    function save() {
      localStorage.setItem(storageKey, String(qty));
    }

    function openCart() {
      container.style.display = "block";
      container.style.opacity = "1";
      container.removeAttribute("aria-hidden");
      document.body.classList.add("local-cart-open");
    }

    function closeCart() {
      container.style.display = "none";
      document.body.classList.remove("local-cart-open");
    }

    function render() {
      const hasItems = qty > 0;
      cartBox.classList.toggle("has-items", hasItems);

      const count = cartBox.querySelector(".cart_count");
      if (count) count.textContent = String(qty);

      form.style.display = hasItems ? "block" : "none";
      if (empty) empty.style.display = hasItems ? "none" : "block";

      if (!hasItems) {
        list.innerHTML = "";
        if (subtotalValue) subtotalValue.textContent = money(0);
        return;
      }

      list.innerHTML = `
        <div class="w-commerce-commercecartitem cart_item">
          <div class="image_product special_modal">
            <img src="${product.image}" alt="${product.name}" class="w-commerce-commercecartitemimage image"/>
          </div>
          <div class="w-commerce-commercecartiteminfo name_price">
            <div class="w-commerce-commercecartproductname product_name">${product.name}</div>
            <div class="price_txt">${money(product.price)}</div>
          </div>
          <div class="qty_remove">
            <input aria-label="Update quantity" class="w-commerce-commercecartquantity qty" required pattern="^[0-9]+$" inputmode="numeric" type="number" min="1" name="quantity" autocomplete="off" value="${qty}"/>
            <a href="#" role="button" class="remove_item w-inline-block" aria-label="Remove item from cart"><div>Remove</div></a>
          </div>
        </div>`;

      if (subtotalValue) subtotalValue.textContent = money(product.price * qty);

      const qtyInput = list.querySelector(".qty");
      const remove = list.querySelector(".remove_item");

      qtyInput.addEventListener("change", function () {
        qty = Math.max(1, Number(qtyInput.value || 1) || 1);
        save();
        render();
      });

      remove.addEventListener("click", function (event) {
        event.preventDefault();
        qty = 0;
        save();
        render();
      });
    }

    function addItem() {
      qty += 1;
      save();
      render();
      openCart();
    }

    if (openLink) {
      openLink.addEventListener("click", function (event) {
        event.preventDefault();
        render();
        openCart();
      });
    }

    if (closeLink) {
      closeLink.addEventListener("click", function (event) {
        event.preventDefault();
        closeCart();
      });
    }

    if (checkout) {
      checkout.addEventListener("click", function (event) {
        event.preventDefault();
        alert("Checkout is disabled in this static clone.");
      });
    }

    document.querySelectorAll("form[data-node-type='commerce-add-to-cart-form']").forEach(function (formEl) {
      formEl.addEventListener("submit", function (event) {
        event.preventDefault();
        addItem();
      });
    });

    document.addEventListener("click", function (event) {
      const basketIcon = event.target.closest(".icon_circle");
      if (basketIcon && basketIcon.querySelector('img[src*="basket-icon"]')) {
        event.preventDefault();
        render();
        openCart();
        return;
      }

      const target = event.target.closest("a, button, input[type='submit']");
      if (!target || cartBox.contains(target)) return;
      if (target.closest("form[data-node-type='commerce-add-to-cart-form']")) return;
      const text = (target.textContent || target.value || "").trim().toLowerCase();
      if (text === "buy now" || text.includes("add to cart")) {
        event.preventDefault();
        addItem();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeCart();
    });

    render();
  });
})();
