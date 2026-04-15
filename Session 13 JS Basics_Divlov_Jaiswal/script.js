const products = [
  { name: "Notebook", price: 99, category: "Stationery", inStock: true },
  { name: "Water Bottle", price: 299, category: "Accessories", inStock: false },
  { name: "Wireless Mouse", price: 799, category: "Electronics", inStock: true },
  { name: "Headphones", price: 1999, category: "Electronics", inStock: true }
];
const list = document.querySelector(".product-list");

const selects = document.querySelectorAll(".filters__select");
const catSel = selects[0];
const sortSel = selects[1];
const colSel = selects[2];
function render(items) {
  let html = "";

  for (let i = 0; i < items.length; i++) {
    const p = items[i];

    html += `
      <div class="product-card">
        <h3 class="product-card__title">${p.name}</h3>
        <p class="product-card__price">₹${p.price}</p>
        <p class="product-card__category">${p.category}</p>
    `;

    if (!p.inStock) {
      html += `<span class="product-card__badge">Out of Stock</span>`;
    }

    html += `</div>`;
  }

  list.innerHTML = html;
}
function update() {
  const cat = catSel.value;
  const order = sortSel.value;

  let result = [];
  for (let i = 0; i < products.length; i++) {
    const p = products[i];

    if (cat === "All Categories") {
      result.push(p);
    } else if (p.category === cat) {
      result.push(p);
    }
  }
  if (order === "Low → High") {
    result.sort((a, b) => a.price - b.price);
  } else if (order === "High → Low") {
    result.sort((a, b) => b.price - a.price);
  }

  render(result);
}
colSel.addEventListener("change", function () {
  let cols = 2;

  if (colSel.value === "3 Columns") {
    cols = 3;
  }

  else if (colSel.value === "4 Columns") {
    cols = 4;
  }

  list.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
});
catSel.addEventListener("change", update);
sortSel.addEventListener("change", update);
render(products);
