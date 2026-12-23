// 1. FUNCTION DECLARATION

// Calculate total price of food items

function calculateTotal(price,quantity){
    let total=price*quantity;
    return total;
}
let bill = calculateTotal(150, 2);
console.log("Function Declaration");
console.log("Total Bill:", bill);

// 2. FUNCTION EXPRESSION

// Calculate 5% GST

const calculateGST=function(amount){
    let gst=amount*0.05;
    return gst;
};
let gstAmount = calculateGST(300);
console.log("Function Expression");
console.log("GST Amount:", gstAmount);

// 3. ARROW FUNCTION

// Calculate 10% discount

const calculateDiscount=(amount)=>{
    return amount*0.10;
};
let discount=calculateDiscount(500);
console.log("Arrow Function");
console.log("Discount:", discount);

// 4. ANONYMOUS FUNCTION

// Execute when button is clicked

// First create a button in HTML with id="orderBtn"

document.getElementById("orderBtn")
.addEventListener("click", function(){
    console.log("Order button clicked!");
    alert("Your order is being processed");
});

// 5. IIFE

// Executes immediately after definition

(function(){
    console.log("IIFE");
    console.log("Campus Canteen Application Started");
})();

// 6. FUNCTION WITH PARAMETERS

function addToCart(item,quantity){
    console.log("Food Item:",item);
    console.log("Quantity:",quantity);
}
addToCart("Chicken Biryani", 2);

// 7. FUNCTION WITHOUT PARAMETERS

function welcome(){
    console.log("Welcome to Campus Canteen!");
}
welcome();

// 8. FUNCTION WITH RETURN VALUE

function calculateBill(price,quantity){
    return price*quantity;
}
let finalBill=calculateBill(80,3);
console.log("Final Bill:",finalBill);

// 9. FUNCTION WITHOUT RETURN VALUE

function showMessage(){
    console.log("Order placed successfully!");
}
showMessage();