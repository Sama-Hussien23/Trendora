
const order = JSON.parse(localStorage.getItem("lastOrder"));

if (order) {

    document.getElementById("order-id").textContent = order.orderId;

    document.getElementById("customer-name").textContent = order.customerName;

    document.getElementById("customer-address").textContent =
        order.address + ", " + order.city;

    document.getElementById("payment-method").textContent = order.paymentMethod;

    document.getElementById("order-total").textContent =
        order.total.toFixed(2);

    const productsContainer = document.getElementById("ordered-products");

    order.products.forEach(function(item) {

        const product = document.createElement("p");

        product.textContent =
            item.name + " x " + item.quantity +
            " - $" + (item.price * item.quantity).toFixed(2);

        productsContainer.appendChild(product);

    });

}
