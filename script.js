const menuItems = [
    {name: "Coffee", price: 50},
    {name: "Tea", price: 30},
    {name: "Burger", price: 100},
    {name: "Pizza", price: 150},
    {name: "Sandwich", price: 70}
];

let cart = [];

function renderMenu(){
    const menu = document.getElementById("menu");
    menu.innerHTML = "";
    menuItems.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "menu-item";
        div.innerHTML = `
        <h3>${item.name}</h3>
        <p>Price: ₹${item.price}</p>
        <button onclick="addToCart(${index})">Add to Cart</button>
        `;
        menu.appendChild(div);
    });
}

function addToCart(index){
    const item = menuItems[index];
    const existing = cart.find(i => i.name === item.name);
    if(existing){
        existing.qty += 1;
    }else{
        cart.push({...item, qty: 1});
    }
    renderCart();
}

function renderCart(){
    const cartDiv = document.getElementById("cart");
    cartDiv.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
        <h4>${item.name}</h4>
        <p>Qty: ${item.qty}</p>
        <p>Subtotal: ₹${itemTotal}</p>
        `;
    });
    
    document.getElementById("total").textContent = `Total: ₹${total}`;
}

function clearCart(){
    cart = [];
    renderCart();
}

renderMenu();