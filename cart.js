
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");
const totalPriceElement = document.getElementById("total-price");

function displayCart() {

    cartItems.innerHTML = "";

    let totalPrice = 0;

    cart.forEach(function(item, index) {

        const itemElement = document.createElement("div");

        itemElement.classList.add("cart-item");

        itemElement.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
            <span>${item.name}</span>

            <div class="quantity-controls">
                <button class="decrease-btn">-</button>
                <span>${item.quantity}</span>
                <button class="increase-btn">+</button>
            </div>

            <span>$${(item.price * item.quantity).toFixed(2)}</span>

            <button class="remove-btn">Remove</button>
        `;

        // Increase quantity
        itemElement.querySelector(".increase-btn").addEventListener("click", function() {

            item.quantity++;

            saveCart();

        });

        // Decrease quantity
        itemElement.querySelector(".decrease-btn").addEventListener("click", function() {

            if (item.quantity > 1) {
                item.quantity--;
            }

            saveCart();

        });

        // Remove product
        itemElement.querySelector(".remove-btn").addEventListener("click", function() {

            cart.splice(index, 1);

            saveCart();

        });

        cartItems.appendChild(itemElement);

        totalPrice += item.price * item.quantity;

    });

    totalPriceElement.textContent = totalPrice.toFixed(2);

}

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

displayCart();


