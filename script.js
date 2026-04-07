let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name,price){

let item = {
name:name,
price:price
};

cart.push(item);

localStorage.setItem("cart",JSON.stringify(cart));

alert(name + " added to cart");

}

if(document.getElementById("cartItems")){

let cartContainer = document.getElementById("cartItems");
let total = 0;

cart.forEach((item,index)=>{

let div = document.createElement("div");

div.innerHTML = `
${item.name} - ₹${item.price}
<button onclick="removeItem(${index})">Remove</button>
`;

cartContainer.appendChild(div);

total += item.price;

});

document.getElementById("total").innerText = "Total: ₹" + total;

}

function removeItem(index){

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

location.reload();

}
function login(){

let username = document.getElementById("username").value;
let password = document.getElementById("password").value;

if(username === "admin" && password === "1234"){

localStorage.setItem("user","loggedin");

document.getElementById("loginMessage").innerText="Login Successful";

setTimeout(()=>{
window.location.href="index.html";
},1000);

}else{

document.getElementById("loginMessage").innerText="Invalid username or password";
}
}