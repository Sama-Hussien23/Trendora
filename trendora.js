
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartNumber = document.getElementById("cart-count");
const addButtons = document.querySelectorAll(".add-to-cart");

// Update Cart Count
function updateCartCount() {

    let count = 0;

    cart.forEach(function(item) {
        count += item.quantity;
    });

    cartNumber.textContent = count;
}

updateCartCount();


// Add Products To Cart
addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productCard = button.closest(".product-card");

        const productName = productCard.querySelector("h3").textContent;

        const productPrice = parseFloat(
            productCard.querySelector("p").textContent.replace("$", "")
        );

        const productImage = productCard.querySelector("img").getAttribute("src");


        // Check if product already exists
        const existingProduct = cart.find(function(item) {
            return item.name === productName;
        });


        if (existingProduct) {

            existingProduct.quantity++;

            existingProduct.image = productImage;

        } else {

            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1,
                image: productImage
            });

        }


        // Save Cart
        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

    });

});



