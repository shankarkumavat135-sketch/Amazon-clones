console.log("Amazon clone loaded");




// LOGIN
function openLogin(){
document.getElementById("loginPage").style.display="flex";
}

function closeLogin(){
document.getElementById("loginPage").style.display="none";
}


// LOAD PRODUCTS
window.onload = function(){
displayProducts(products);
};


// DISPLAY PRODUCTS
function displayProducts(list){

let container = document.getElementById("allProducts");

container.innerHTML = "";

list.forEach(function(product){

container.innerHTML += `
<a href="product.html?id=${product.id}">
<div class="product-box ${product.category} ${product.brand}">
<img src="${product.img}">
<h4>${product.title}</h4>
<p class="price">${product.price}</p>
</div>
</a>
`;

});

}


// FILTERS

function showAll(){
displayProducts(products);
}

// ✅ ये functions replace करें
function showMobiles() {
  window.location.href = "mobiles.html";  // ✅ बस ये
}

function showWatch(){

let watchProducts = products.filter(function(product){
return product.category === "Watch";
});

displayProducts(watchProducts);

}

function showElectronics(){
let electronicProducts = products.filter(p => p.category === "Electronic");
displayProducts(electronicProducts);
}

function showFashionMan(){
let fashionProducts = products.filter(p => p.category === "Fashion Man");
displayProducts(fashionProducts);
}

function openBrandPage(brand){
  window.location.href = "brand.html?brand=" + brand;
}

function goBack(){
  window.history.back();
}

// OPEN PRODUCT PAGE
function openProduct(id){

window.location.href = "product.html?id=" + id;

}


// BUY PRODUCT
function buyProduct(name, price, image){

let orders = JSON.parse(localStorage.getItem("orders")) || [];

orders.push({
name:name,
price:price,
image:image
});

localStorage.setItem("orders", JSON.stringify(orders));

alert("Order Placed Successfully!");

}


// ADD TO CART
function addToCart(name, price){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.push({
name:name,
price:price
});

localStorage.setItem("cart", JSON.stringify(cart));

alert("Product added to cart");
}







// script.js में ये function add करें
function showAll() {
    // सभी products show करें
    let products = document.querySelectorAll(".product-box");
    products.forEach(function(product) {
        product.style.display = "block";
    });
    
    // Category slider बंद करें (अगर open हो)
    closeCategorySlider();
}

function showMobiles() {
    filterProducts('Mobiles');
}

function showElectronics() {
    filterProducts('Electronics');
    console.log('Electronics filtered');
}

// Category Slider के लिए function
function openCategorySlider() {
    document.getElementById('categorySlider').style.display = 'flex';
}

function closeCategorySlider() {
    document.getElementById('categorySlider').style.display = 'none';
}








// Side Menu Functions
function openMenu() {
    document.getElementById("sideMenu").classList.add("active");
    document.body.style.overflow = "hidden"; // Scroll disable
}

function closeMenu() {
    document.getElementById("sideMenu").classList.remove("active");
    document.body.style.overflow = "auto"; // Scroll enable
}

function openMenu() {
  document.getElementById('sideMenu').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  document.getElementById('sideMenu').classList.remove('open');
  document.body.style.overflow = 'auto';
}

// User Login Status Update
function updateMenuUser(userName) {
    document.getElementById("menuUser").innerText = `Hello, ${userName}`;
    document.getElementById("menuSignIn").innerText = "Account Settings";
    document.getElementById("menuSignIn").onclick = openOrders;
}

// Logout Function
function logout() {
    auth.signOut().then(() => {
        document.getElementById("menuUser").innerText = "Hello, Sign In";
        document.getElementById("userText").innerText = "Sign In";
        document.getElementById("userPhoto").style.display = "none";
        document.getElementById("menuSignIn").innerText = "Sign In";
        document.getElementById("menuSignIn").onclick = openLogin;
        closeMenu();
        alert("Logged out successfully!");
    });
}

// Login के बाद menu update
// Firebase login functions में ये line add करें:
auth.onAuthStateChanged((user) => {
    if (user) {
        document.getElementById("userText").innerText = "Hello, " + user.email;
        document.getElementById("menuUser").innerText = "Hello, " + user.email.split('@')[0];
        document.getElementById("menuSignIn").innerText = "Account";
        document.getElementById("menuSignIn").onclick = openOrders;
    }
});







// Side Menu Functions
function openMenu() {
    document.getElementById("sideMenu").classList.add("active");
    document.body.style.overflow = "hidden"; // Scroll disable
}

function closeMenu() {
    document.getElementById("sideMenu").classList.remove("active");
    document.body.style.overflow = "auto"; // Scroll enable
}

// User Login Status Update
function updateMenuUser(userName) {
    document.getElementById("menuUser").innerText = `Hello, ${userName}`;
    document.getElementById("menuSignIn").innerText = "Account Settings";
    document.getElementById("menuSignIn").onclick = openOrders;
}

// Logout Function
function logout() {
    auth.signOut().then(() => {
        document.getElementById("menuUser").innerText = "Hello, Sign In";
        document.getElementById("userText").innerText = "Sign In";
        document.getElementById("userPhoto").style.display = "none";
        document.getElementById("menuSignIn").innerText = "Sign In";
        document.getElementById("menuSignIn").onclick = openLogin;
        closeMenu();
        alert("Logged out successfully!");
    });
}

// Login के बाद menu update
// Firebase login functions में ये line add करें:
auth.onAuthStateChanged((user) => {
    if (user) {
        document.getElementById("userText").innerText = "Hello, " + user.email;
        document.getElementById("menuUser").innerText = "Hello, " + user.email.split('@')[0];
        document.getElementById("menuSignIn").innerText = "Account";
        document.getElementById("menuSignIn").onclick = openOrders;
    }
});

















