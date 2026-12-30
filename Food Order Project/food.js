const products = [
    {id:1,name:"Classic Burger",category:"Burger",price:129,img:"photo-1568901346375-23c9450c58cd",desc:"Juicy burger with fresh vegetables."},
    {id:2,name:"Cheese Burger",category:"Burger",price:149,img:"photo-1571091718767-18b5b1457add",desc:"Delicious burger loaded with cheese."},
    {id:3,name:"Veg Burger",category:"Burger",price:119,img:"photo-1550547660-d9450f859349",desc:"Fresh and tasty vegetable burger."},
    {id:4,name:"Double Patty Burger",category:"Burger",price:199,img:"photo-1553979459-d2229ba7433a",desc:"Double patty with special sauce."},
    {id:5,name:"Chicken Burger",category:"Burger",price:179,img:"photo-1606755962773-d324e0a13086",desc:"Crispy chicken burger."},

    {id:6,name:"Margherita Pizza",category:"Pizza",price:199,img:"photo-1579751626657-72bc17010498",desc:"Classic pizza with cheese."},
    {id:7,name:"Farmhouse Pizza",category:"Pizza",price:249,img:"photo-1513104890138-7c749659a591",desc:"Loaded with fresh vegetables."},
    {id:8,name:"Paneer Pizza",category:"Pizza",price:269,img:"photo-1593560708920-61dd98c46a4e",desc:"Delicious paneer topping."},
    {id:9,name:"Cheese Burst Pizza",category:"Pizza",price:299,img:"photo-1571407970349-bc81e7e96d47",desc:"Extra cheesy pizza."},
    {id:10,name:"Mexican Pizza",category:"Pizza",price:279,img:"photo-1604382355076-af4b0eb60143",desc:"Mexican spices and toppings."},

    {id:11,name:"White Sauce Pasta",category:"Pasta",price:179,img:"photo-1473093295043-cdd812d0e601",desc:"Creamy white sauce pasta."},
    {id:12,name:"Red Sauce Pasta",category:"Pasta",price:169,img:"photo-1551183053-bf91a1d81141",desc:"Italian red sauce pasta."},
    {id:13,name:"Pink Sauce Pasta",category:"Pasta",price:199,img:"photo-1473093295043-cdd812d0e601",desc:"Rich and creamy pink pasta."},
    {id:14,name:"Alfredo Pasta",category:"Pasta",price:219,img:"photo-1551183053-bf91a1d81141",desc:"Classic Alfredo pasta."},
    {id:15,name:"Arrabbiata Pasta",category:"Pasta",price:199,img:"photo-1473093295043-cdd812d0e601",desc:"Spicy Italian pasta."},

    {id:16,name:"Veg Biryani",category:"Indian",price:159,img:"photo-1563379091339-03246963d96c",desc:"Aromatic vegetable biryani."},
    {id:17,name:"Paneer Biryani",category:"Indian",price:199,img:"photo-1589302168068-964664d93dc0",desc:"Delicious paneer biryani."},
    {id:18,name:"Chicken Biryani",category:"Indian",price:229,img:"photo-1563379091339-03246963d96c",desc:"Traditional chicken biryani."},
    {id:19,name:"Masala Dosa",category:"Indian",price:99,img:"photo-1589301760014-d929f3979dbc",desc:"Crispy dosa with potato filling."},
    {id:20,name:"Paneer Butter Masala",category:"Indian",price:199,img:"photo-1631452180519-c014fe946bc7",desc:"Rich paneer curry."},

    {id:21,name:"French Fries",category:"Snacks",price:99,img:"photo-1573080496219-bb080dd4f877",desc:"Golden crispy french fries."},
    {id:22,name:"Peri Peri Fries",category:"Snacks",price:129,img:"photo-1630384060421-cb20d0e0649d",desc:"Spicy peri peri fries."},
    {id:23,name:"Cheese Sandwich",category:"Snacks",price:119,img:"photo-1528735602780-2552fd46c7af",desc:"Grilled cheese sandwich."},
    {id:24,name:"Spring Roll",category:"Snacks",price:139,img:"photo-1544025162-d76694265947",desc:"Crispy vegetable spring rolls."},
    {id:25,name:"Chicken Nuggets",category:"Snacks",price:159,img:"photo-1562967914-608f82629710",desc:"Crispy chicken nuggets."},

    {id:26,name:"Cold Coffee",category:"Drinks",price:99,img:"photo-1461023058943-07fcbe16d735",desc:"Chilled creamy cold coffee."},
    {id:27,name:"Chocolate Shake",category:"Drinks",price:129,img:"photo-1572490122747-3968b75cc699",desc:"Rich chocolate milkshake."},
    {id:28,name:"Oreo Shake",category:"Drinks",price:149,img:"photo-1572490122747-3968b75cc699",desc:"Oreo blended milkshake."},
    {id:29,name:"Chocolate Brownie",category:"Drinks",price:119,img:"photo-1606313564200-e75d5e30476c",desc:"Soft chocolate brownie."},
    {id:30,name:"Chocolate Ice Cream",category:"Drinks",price:89,img:"photo-1563805042-7684c019e1cb",desc:"Delicious chocolate ice cream."}
];

let cart = JSON.parse(localStorage.getItem("foodieCart")) || [];
let selectedCategory = "All";

function imageUrl(id) {
    return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;
}

function renderProducts() {
    const search = document.getElementById("search").value.toLowerCase();

    const filtered = products.filter(p =>
        (selectedCategory === "All" || p.category === selectedCategory) &&
        p.name.toLowerCase().includes(search)
    );

    const grid = document.getElementById("food-grid");

    if (!filtered.length) {
        grid.innerHTML = "<p>No food items found.</p>";
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div class="food-card">
            <img src="${imageUrl(p.img)}"
                 alt="${p.name}"
                 loading="lazy"
                 onerror="this.src='https://placehold.co/600x400?text=Food+Image'">

            <div class="food-info">
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                <div class="food-bottom">
                    <span class="price">₹${p.price}</span>
                    <button class="add-btn" onclick="addToCart(${p.id})">
                        + Add
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

function setCategory(category, button) {
    selectedCategory = category;

    document.querySelectorAll(".categories button").forEach(btn =>
        btn.classList.remove("active")
    );

    button.classList.add("active");
    renderProducts();
}

function saveCart() {
    localStorage.setItem("foodieCart", JSON.stringify(cart));
    updateCart();
}

function addToCart(id) {
    const item = cart.find(p => p.id === id);

    if (item) {
        item.qty++;
    } else {
        cart.push({id, qty:1});
    }

    saveCart();
    showToast("Food added to cart successfully!");
}

function changeQty(id, amount) {
    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.qty += amount;

    if (item.qty <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    saveCart();
}

function updateCart() {
    const count = cart.reduce((sum,p) => sum + p.qty,0);
    document.getElementById("cart-count").textContent = count;

    const container = document.getElementById("cart-items");

    if (!cart.length) {
        container.innerHTML = "<p>Your cart is empty! 🍔</p>";
    } else {
        container.innerHTML = cart.map(item => {
            const p = products.find(x => x.id === item.id);

            return `
                <div class="cart-item">
                    <img src="${imageUrl(p.img)}" alt="${p.name}">
                    <div class="cart-item-info">
                        <h4>${p.name}</h4>
                        <p>₹${p.price * item.qty}</p>
                        <div class="qty">
                            <button onclick="changeQty(${p.id},-1)">−</button>
                            ${item.qty}
                            <button onclick="changeQty(${p.id},1)">+</button>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    }

    const subtotal = cart.reduce((sum,item) => {
        const p = products.find(x => x.id === item.id);
        return sum + p.price * item.qty;
    },0);

    const delivery = subtotal === 0 ? 0 : subtotal >= 499 ? 0 : 40;

    document.getElementById("subtotal").textContent = "₹" + subtotal;
    document.getElementById("delivery").textContent = "₹" + delivery;
    document.getElementById("total").textContent = "₹" + (subtotal + delivery);
}

function toggleCart() {
    document.getElementById("cart-sidebar").classList.toggle("open");
    document.getElementById("overlay").classList.toggle("show");
}

function checkout() {
    if (!cart.length) {
        showToast("Please add food to your cart!");
        return;
    }

    document.getElementById("cart-sidebar").classList.remove("open");
    document.getElementById("overlay").classList.remove("show");
    document.getElementById("checkout-modal").classList.add("show");
}

function closeCheckout() {
    document.getElementById("checkout-modal").classList.remove("show");
}

document.getElementById("order-form").addEventListener("submit",function(e) {
    e.preventDefault();

    const name = document.getElementById("customer-name").value;
    const phone = document.getElementById("customer-phone").value;
    const address = document.getElementById("customer-address").value;
    const payment = document.getElementById("payment-method").value;

    const subtotal = cart.reduce((sum,item) => {
        const p = products.find(x => x.id === item.id);
        return sum + p.price * item.qty;
    },0);

    const total = subtotal + (subtotal >= 499 ? 0 : 40);

    const order = {
        orderId: "FD" + Date.now(),
        name, phone, address, payment,
        total,
        items: cart,
        date: new Date().toLocaleString()
    };

    let orders = JSON.parse(localStorage.getItem("foodieOrders")) || [];
    orders.push(order);
    localStorage.setItem("foodieOrders",JSON.stringify(orders));

    alert(
        "🎉 ORDER PLACED SUCCESSFULLY!\n\n" +
        "Order ID: " + order.orderId +
        "\nCustomer: " + name +
        "\nTotal: ₹" + total +
        "\nPayment: " + payment +
        "\n\nThank you for ordering with FOODIE!"
    );

    cart = [];
    saveCart();
    closeCheckout();
    this.reset();
});

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    },2000);
}

renderProducts();
updateCart();