const API = "http://localhost:5000";

let editId = null;

// SWITCH PAGES
function show(page) {
  document.getElementById("login").style.display = "none";
  document.getElementById("register").style.display = "none";
  document.getElementById("dashboard").style.display = "none";

  document.getElementById(page).style.display = "block";
}

// REGISTER
function register() {
  fetch(API + "/register", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({
      name: document.getElementById("regName").value,
      email: document.getElementById("regEmail").value,
      password: document.getElementById("regPassword").value
    })
  })
  .then(res => res.text())
  .then(msg => alert(msg))
  .catch(err => console.error(err));
}

// LOGIN
function login() {
  fetch(API + "/login", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({
      email: document.getElementById("loginEmail").value,
      password: document.getElementById("loginPassword").value
    })
  })
  .then(res => res.text())
  .then(msg => {
    if(msg === "Success"){
      show("dashboard");
      loadProducts();
    } else {
      alert(msg);
    }
  });
}

// LOAD PRODUCTS
function loadProducts() {
  fetch(API + "/products")
  .then(res => res.json())
  .then(data => {
    const products = document.getElementById("products");
    products.innerHTML = "";

    data.forEach(p => {
      products.innerHTML += `
        <div class="card">
          <h3>${p.name}</h3>
          <p>₱${p.price}</p>
          <p>${p.farmer}</p>
          <button onclick="editProduct('${p._id}','${p.name}','${p.price}','${p.farmer}')">Edit</button>
          <button onclick="deleteProduct('${p._id}')">Delete</button>
        </div>
      `;
    });
  });
}

// ADD or UPDATE
function addProduct() {
  const data = {
    name: document.getElementById("pname").value,
    price: document.getElementById("price").value,
    farmer: document.getElementById("farmer").value,
    farm: document.getElementById("farm").value,
    location: document.getElementById("location").value
  };

  if(editId){
    fetch(API + "/products/" + editId, {
      method:"PUT",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify(data)
    })
    .then(() => {
      editId = null;
      loadProducts();
    });
  } else {
    fetch(API + "/products", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(data => {
      console.log("Created:", data);
      loadProducts();
    })
    .catch(err => console.error(err));
  }
}

// EDIT
function editProduct(id, name, price, farmer) {
  editId = id;
  document.getElementById("pname").value = name;
  document.getElementById("price").value = price;
  document.getElementById("farmer").value = farmer;
}

// DELETE
function deleteProduct(id) {
  fetch(API + "/products/" + id, {
    method:"DELETE"
  }).then(loadProducts);
}