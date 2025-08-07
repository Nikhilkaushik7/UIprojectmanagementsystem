let productId = 1; 

const form = document.getElementById("addProductForm");
const tableBody = document.getElementById("product-table-body");

form.addEventListener("submit", function (event) {
  event.preventDefault(); 

  const name = document.getElementById("name").value.trim();
  const quantity = document.getElementById("quantity").value.trim();
  const price = document.getElementById("price").value.trim();

  if (!name || !quantity || !price) {
    alert("Please fill in all fields.");
    return;
  }

  const product = {
    name,
    quantity,
    price
  };

  addProductRowToTable(product, productId++);

  form.reset();
});

function addProductRowToTable(product, id) {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${id}</td>
    <td>${product.name}</td>
    <td>${product.quantity}</td>
    <td>${product.price}</td>
  `;

  tableBody.appendChild(row);
}
