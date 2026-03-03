// Load Products
fetch("/api/products")
.then(res => res.json())
.then(data => {
    const container = document.getElementById("products");

    data.forEach(product => {
        container.innerHTML += `
            <div class="card">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick='addToCart(${JSON.stringify(product)})'>
                    Add to Cart
                </button>
            </div>
        `;
    });
});

// Add to Cart Function
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
}