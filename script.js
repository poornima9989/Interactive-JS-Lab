const canteenName = "Campus Canteen";
const gstRate = 0.05;
let cart = [];

function addToCart(name, price) {
    let found = cart.find(item => item.name === name);

    if (found) {
        found.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}

function calculateSubtotal(price, quantity) {
    return price * quantity;
}

const calculateGST = function(amount) {
    return amount * gstRate;
};

const calculateDiscount = (amount) => {
    return amount * 0.05;
};

function displayCart() {
    let cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = '<tr><td colspan="5">Your cart is empty.</td></tr>';
    }

    let subtotal = 0;

    cart.forEach((item, index) => {
        let itemTotal = calculateSubtotal(item.price, item.quantity);
        subtotal += itemTotal;

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>
                <input class="quantity" type="number" min="1"
                    value="${item.quantity}"
                    onchange="changeQuantity(${index}, this.value)">
            </td>
            <td>₹${itemTotal}</td>
            <td>
                <button class="remove-button" onclick="removeItem(${index})">Remove</button>
            </td>
        `;

        cartItems.appendChild(row);
    });

    let discount = calculateDiscount(subtotal);
    let gst = calculateGST(subtotal - discount);
    let total = subtotal - discount + gst;

    document.getElementById("subtotal").innerText = subtotal.toFixed(2);
    document.getElementById("discount").innerText = discount.toFixed(2);
    document.getElementById("gst").innerText = gst.toFixed(2);
    document.getElementById("total").innerText = total.toFixed(2);

    document.dispatchEvent(new CustomEvent("cartUpdated"));
}

function changeQuantity(index, quantity) {
    quantity = parseInt(quantity);

    if (quantity < 1 || isNaN(quantity)) {
        quantity = 1;
    }

    cart[index].quantity = quantity;
    displayCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Please add items to your cart first.");
        return;
    }

    let answer = confirm("Do you want to place this order?");

    if (answer) {
        let customerName = prompt("Please enter your name:");

        if (customerName !== null && customerName.trim() !== "") {
            alert("Thank you, " + customerName + "! Your order has been placed successfully.");
            cart = [];
            displayCart();
        } else {
            alert("Please enter your name to complete the order.");
        }
    }
}

// Search food items
document.getElementById("search").addEventListener("input", function() {
    let searchText = this.value.toLowerCase();
    let foodItems = document.querySelectorAll(".food-item");

    foodItems.forEach(item => {
        let foodName = item.querySelector("h3").innerText.toLowerCase();

        if (foodName.includes(searchText)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
});

// Initialize the canteen page
(function() {
    document.title = canteenName;
    displayCart();
})();

// Custom event listener for cart updates
document.addEventListener("cartUpdated", function() {
    console.log("Cart updated successfully");
});
