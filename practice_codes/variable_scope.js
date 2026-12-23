
//variables
var canteenName="Campus Canteen";
let foodItem="Chicken Biryani";
const foodPrice=150;

console.log("Canteen Name:",canteenName);
console.log("Food Item:",foodItem);
console.log("Food Price:",foodPrice);

// Reassigning variables
foodItem="Veg Fried Rice";
console.log("Updated Food Item:",foodItem);

var canteenName="College Canteen";
console.log("Updated Canteen:",canteenName);

let quantity=2;
quantity=3;

console.log("Quantity:", quantity);

// 2. GLOBAL SCOPE

const globalCanteenName="RGUKT Canteen";

function displayCanteen(){
    console.log("Global Scope:",globalCanteenName);
}

displayCanteen();

// 3. FUNCTION SCOPE

function calculateBill(){
    let total=500;
    var billAmount=500;
    console.log("Total Amount:",total);
    console.log("Bill Amount:",billAmount);
}

calculateBill();

// 4. BLOCK SCOPE

if (true){
    let discount=50;
    const gst=5;
    var offer="Festival Offer";

    console.log("Discount:",discount);
    console.log("GST:",gst);
    console.log("Offer:",offer);
}

// let and const are not accessible here
// var is accessible outside the block
console.log("Outside Block:",offer);
// 5. LEXICAL SCOPE

function cart(){
    let total=500;
    function displayTotal(){
        console.log("Cart Total:",total);
    }
    displayTotal();
}
cart();

// 6. PRACTICAL CANTEEN EXAMPLE

const itemName="Masala Dosa";
const price=60;
let itemQuantity=3;
let totalPrice=price*itemQuantity;

console.log("Food Item:", itemName);
console.log("Price:", price);
console.log("Quantity:", itemQuantity);
console.log("Total Price:", totalPrice);