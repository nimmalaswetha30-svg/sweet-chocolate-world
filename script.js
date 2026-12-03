
let cart = [];
let total = 0;

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    total = total + price;

    displayCart();
}

function displayCart() {

    let list = document.getElementById("cartItems");

    list.innerHTML = "";

    cart.forEach(function(item, index) {

        let li = document.createElement("li");

        li.innerHTML = item.name + " - ₹" + item.price;

        let btn = document.createElement("button");

        btn.innerText = "Remove";

        btn.onclick = function() {
            total -= item.price;
            cart.splice(index, 1);
            displayCart();
        };

        li.appendChild(btn);

        list.appendChild(li);

    });

    document.getElementById("total").innerText =
        "Total: ₹" + total;
}
