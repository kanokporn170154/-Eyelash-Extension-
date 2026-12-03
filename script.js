
let cartCount = 0;

function addToCart(productName) {
    cartCount++;

    document.getElementById("cartCount").textContent = cartCount;

    alert("เพิ่ม " + productName + " ลงในตะกร้าแล้ว 💗");
}

function searchProducts() {
    let input = document
        .getElementById("searchInput")
        .value.toLowerCase();

    let products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {
        let name = product.querySelector("h3")
            .textContent.toLowerCase();

        let description = product.querySelector("p")
            .textContent.toLowerCase();

        if (name.includes(input) || description.includes(input)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}

document.getElementById("searchInput")
    .addEventListener("keyup", searchProducts);

    