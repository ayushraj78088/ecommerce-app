document.addEventListener("DOMContentLoaded", () => {
    const products = [
        {id: 1, name: "Product 1", price: 29.99},
        {id: 2, name: "Product 2", price: 19.99},
        {id: 3, name: "Product 3", price: 59.99}
    ]

    const cart = [];

    const productList = document.querySelector("#product-list")
    const cartItems = document.querySelector("#cart-items")
    const emptyCartMsg = document.querySelector("#empty-cart")
    const cartTotalMsg = document.querySelector("#cart-total")
    const totalPriceDisplay = document.querySelector("#total-price")
    const checkoutBtn = document.querySelector("#checkout-btn")

    products.forEach((product) => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product")
        productDiv.innerHTML = `
        <span>${product.name} - $${product.price.toFixed(2)}</span>
        <button data-id="${product.id}">Add to cart</button>`
        productList.appendChild(productDiv);
    })

    productList.addEventListener("click", (e) => {
        if(e.target.tagName === "BUTTON"){
            const productId = parseInt(e.target.getAttribute("data-id"));
            const product = products.find(p => p.id === productId)
            addToCart(product)
        }
    })

    function addToCart(product){
        cart.push(product);
        renderCart();
    }

    function renderCart(){
        // emptyCartMsg.classList.add("hidden")
        cartItems.innerHTML = ""
        let totalPrice = 0;
        
        if(cart.length > 0){
            emptyCartMsg.classList.add("hidden")
            cartTotalMsg.classList.remove("hidden")
            cart.forEach((item) => {
                totalPrice += item.price
                const cartItem = document.createElement("div")
                cartItem.innerHTML = `
                ${item.name} - $${item.price.toFixed(2)}`
                cartItems.appendChild(cartItem)
                totalPriceDisplay.textContent = `${totalPrice.toFixed(2)}`
            })
        } else {
            emptyCartMsg.classList.remove("hidden")
            totalPriceDisplay.textContent = `$0.00`
            cartTotalMsg.classList.add("hidden")
            cartItems.innerHTML = "Cart is empty again!"
            
        }
    } 

    checkoutBtn.addEventListener("click", () => {
        cart.length = 0;
        alert("Checkout successfully")
        renderCart();
    })
})

//tasks : add delete button, use local storage