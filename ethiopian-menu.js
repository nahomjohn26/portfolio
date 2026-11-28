const menuData = JSON.parse(document.querySelector("#menu-data").textContent);
const menuGrid = document.querySelector("#menu-grid");
const orderItems = document.querySelector("#order-items");
const orderCount = document.querySelector("#order-count");
const orderTotal = document.querySelector("#order-total");
const orderStatus = document.querySelector("#order-status");
const selectedItems = new Map();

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
}

for (const item of menuData) {
    menuGrid.append(createMenuCard(item));
}
