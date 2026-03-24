//Q1
function ArrayChunks(arr,size){
    const result=[]
    if (arr.length>=2 && arr.length<=105 && size>=1 && size<=arr.length+1){
        const parsed = JSON.parse(arr);
        for(let i=0;i<parsed.length;i+=size){
            result.push(parsed.slice(i,i+size))
        }
        return result
    }
    else{ 
        console.log("Error check array size or chunk size")
        return []
    }
}

console.log(ArrayChunks("[1,9,6,3,2]",0))


//Q2
/*const morningTheme = {
    backgroundColor: "#8fd0f5",
    textColor: "#e0f763",
    headingStyle: {
        color: "#e0f763",
        fontFamily: "Arial"
    }
};

const afternoonTheme = {
    backgroundColor: "#0e83d1",
    textColor: "#aaa9a9",
    headingStyle: {
        color: "#aaa9a9",
        fontFamily: "Verdana"
    }
};

const nightTheme = {
    backgroundColor: "#2600ffbd",
    textColor: "#f8e326",
    headingStyle: {
        color: "#f8e326",
        fontFamily: "Georgia"
    }
};

function applyTheme(theme) {
    document.body.style.backgroundColor = theme.backgroundColor;

    document.body.style.color = theme.textColor;

    const headings = document.querySelectorAll("h1");
    headings.forEach(function(h1) {
        h1.style.color = theme.headingStyle.color;
        h1.style.fontFamily = theme.headingStyle.fontFamily;
    });
}

document.getElementById("morningBtn").addEventListener("click", function() {
    applyTheme(morningTheme);
});

document.getElementById("afternoonBtn").addEventListener("click", function() {
    applyTheme(afternoonTheme);
});

document.getElementById("nightBtn").addEventListener("click", function() {
    applyTheme(nightTheme);
});*/


//Q3
/*document.addEventListener("DOMContentLoaded", function() {
    const grid = document.getElementById("inventory-grid");
    const taxBtn = document.getElementById("taxBtn");

    let inventory = [
        { id: 1, name: "Organic Bananas", category: "Fruit", stock: 12, price: 0.99 },
        { id: 2, name: "Whole Milk", category: "Dairy", stock: 2, price: 3.50 },
        { id: 3, name: "Sourdough Bread", category: "Bakery", stock: 0, price: 4.25 },
        { id: 4, name: "Roasted Almonds", category: "Snacks", stock: 25, price: 8.00 }
    ];

    let showTax = false;

    function renderInventory(data) {
        grid.innerHTML = ""; 
        data.forEach(item => {
            const card = document.createElement("div");
            card.style.border = "1px solid #ccc";
            card.style.padding = "10px";
            card.style.margin = "10px 0";
            card.style.borderRadius = "5px";

            const name = document.createElement("h3");
            name.textContent = item.name;
            card.appendChild(name);

            if (item.stock === 0) {
                const badge = document.createElement("span");
                badge.textContent = "Restock Needed";
                badge.style.display = "block";
                badge.style.color = "red";
                badge.style.fontWeight = "bold";
                badge.style.marginBottom = "5px";
                card.appendChild(badge);
            }

            const category = document.createElement("p");
            category.textContent = "Category: " + item.category;
            card.appendChild(category);

            const price = document.createElement("p");
            price.textContent = "Price: $" + (showTax ? (item.price * 1.1).toFixed(2) : item.price.toFixed(2));
            card.appendChild(price);

            const stock = document.createElement("p");
            stock.textContent = "Stock: " + item.stock;
            if (item.stock > 0 && item.stock < 5) {
                stock.style.color = "orange";
                stock.style.fontWeight = "bold";
            }
            card.appendChild(stock);

            const removeBtn = document.createElement("button");
            removeBtn.textContent = "Remove";
            removeBtn.style.marginTop = "5px";
            removeBtn.addEventListener("click", () => {
                inventory = inventory.filter(p => p.id !== item.id);
                renderInventory(inventory);
            });
            card.appendChild(removeBtn);

            grid.appendChild(card);
        });
    }

    taxBtn.addEventListener("click", () => {
        showTax = !showTax;
        renderInventory(inventory);
    });

    renderInventory(inventory);
});*/

