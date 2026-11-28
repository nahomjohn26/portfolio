const menuData = JSON.parse(document.querySelector("#menu-data").textContent);
const menuGrid = document.querySelector("#menu-grid");
const orderItems = document.querySelector("#order-items");
const orderCount = document.querySelector("#order-count");
const orderTotal = document.querySelector("#order-total");
const placeOrderButton = document.querySelector("#place-order-button");
const orderCountdown = document.querySelector("#order-countdown");
const countdownTime = document.querySelector("#countdown-time");
const orderStatus = document.querySelector("#order-status");
const selectedItems = new Map();
const preparationTimeMs = 60 * 1000;
let readyAt = 0;
let countdownInterval;
let orderPlaced = false;

function createMenuCard(item) {
    const card = document.createElement("article");
    card.className = "menu-card";

    const image = document.createElement("img");
    image.className = "menu-image";
    image.src = item.image;
    image.alt = item.nameAm;
    image.loading = "lazy";

    const name = document.createElement("h3");
    name.textContent = item.nameAm;

    const englishName = document.createElement("span");
    englishName.className = "english-name";
    englishName.lang = "en";
    englishName.textContent = item.nameEn;

    const description = document.createElement("p");
    description.className = "description";
    description.textContent = item.descriptionAm;

    const englishDescription = document.createElement("span");
    englishDescription.className = "english-description";
    englishDescription.lang = "en";
    englishDescription.textContent = item.descriptionEn;
    description.append(englishDescription);

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = `${item.price} ብር`;

    const button = document.createElement("button");
    button.className = "order-button";
    button.type = "button";
    button.textContent = "ወደ ትዕዛዝ ጨምር";
    button.addEventListener("click", function () {
        if (orderPlaced) {
            return;
        }

        const quantity = selectedItems.get(item.id) || 0;
        selectedItems.set(item.id, quantity + 1);
        orderStatus.textContent = `${item.nameAm} ወደ ትዕዛዝ ዝርዝር ተጨመረ።`;
        updateOrder();
    });

    card.append(image, name, englishName, description, price, button);
    return card;
}

function updateOrder() {
    let itemCount = 0;
    let total = 0;
    orderItems.replaceChildren();

    for (const item of menuData) {
        const quantity = selectedItems.get(item.id) || 0;
        if (quantity === 0) {
            continue;
        }

        itemCount += quantity;
        total += item.price * quantity;

        const orderLine = document.createElement("li");
        orderLine.textContent = `${item.nameAm} × ${quantity} — ${item.price * quantity} ብር`;
        orderItems.append(orderLine);
    }

    orderCount.textContent = `የተመረጡ ምግቦች: ${itemCount}`;
    orderTotal.textContent = `${total} ብር`;
    placeOrderButton.disabled = itemCount === 0 || orderPlaced;
}

function updateCountdown() {
    const remainingSeconds = Math.max(0, Math.ceil((readyAt - Date.now()) / 1000));
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = String(remainingSeconds % 60).padStart(2, "0");
    countdownTime.textContent = `${minutes}:${seconds}`;
    countdownTime.dateTime = `PT${minutes}M${seconds}S`;

    if (remainingSeconds === 0) {
        window.clearInterval(countdownInterval);
        orderStatus.textContent = "ትዕዛዝዎ ዝግጁ ነው! Your sample order is ready!";
        orderStatus.classList.add("is-ready");
    }
}

for (const item of menuData) {
    menuGrid.append(createMenuCard(item));
}

placeOrderButton.addEventListener("click", function () {
    if (selectedItems.size === 0 || orderPlaced) {
        return;
    }

    orderPlaced = true;
    readyAt = Date.now() + preparationTimeMs;
    placeOrderButton.disabled = true;
    menuGrid.querySelectorAll(".order-button").forEach(function (button) {
        button.disabled = true;
    });

    orderStatus.classList.remove("is-ready");
    orderStatus.textContent = "ትዕዛዝዎ ተቀብሏል። Your sample order is being prepared.";
    orderCountdown.hidden = false;
    updateCountdown();
    countdownInterval = window.setInterval(updateCountdown, 1000);
});
