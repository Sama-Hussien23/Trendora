
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");

let total = 0;

cart.forEach(function(item) {

    const product = document.createElement("div");

    product.classList.add("checkout-product");

    product.innerHTML = `
        <span>${item.name} x ${item.quantity}</span>
        <span>$${(item.price * item.quantity).toFixed(2)}</span>
    `;

    checkoutItems.appendChild(product);

    total += item.price * item.quantity;

});

checkoutTotal.textContent = total.toFixed(2);

const checkoutForm = document.getElementById("checkout-form");

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const customerName = checkoutForm.querySelector(
        'input[type="text"]'
    ).value;

    const email = checkoutForm.querySelector(
        'input[type="email"]'
    ).value;

    const phone = checkoutForm.querySelector(
        'input[type="tel"]'
    ).value;

    const address = checkoutForm.querySelectorAll(
        'input[type="text"]'
    )[1].value;

    const city = checkoutForm.querySelectorAll(
        'input[type="text"]'
    )[2].value;

    const paymentMethod = checkoutForm.querySelector(
        'input[name="payment"]:checked'
    ).value;

    const order = {
    orderId: "TR-" + Date.now(),
    customerName: customerName,
    email: email,
    phone: phone,
    address: address,
    city: city,
    paymentMethod: paymentMethod,
    products: cart,
    total: total
};

    localStorage.setItem("lastOrder", JSON.stringify(order));

    localStorage.removeItem("cart");

    window.location.href = "success.html";

});
