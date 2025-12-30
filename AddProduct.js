document.addEventListener("DOMContentLoaded", function () {
    loadProductChecklist();
  
    document.getElementById("productForm").addEventListener("submit", function (e) {
      e.preventDefault();
  
      const productName = document.getElementById("productName").value;
      const productPrice = document.getElementById("productPrice").value;
      const productImage = document.getElementById("productImage").value;
  
      const product = {
        productName: productName,
        productPrice: parseFloat(productPrice),
        productImage: productImage,
      };
  
      fetch("http://localhost:8080/api/products/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      })
        .then((response) => {
          if (!response.ok) throw new Error("Failed to add product");
          return response.json();
        })
        .then((data) => {
          alert("Product added successfully!");
          loadProductChecklist(); // Refresh checklist
        })
        .catch((error) => {
          console.error("Error adding product:", error);
          alert("Failed to add product!");
        });
    });
  });
  
  function loadProductChecklist() {
    fetch("http://localhost:8080/api/products")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch products");
        return response.json();
      })
      .then((products) => {
        const checklistDiv = document.getElementById("productChecklist");
        checklistDiv.innerHTML = ""; // Clear existing content
  
        products.forEach((product) => {
          const productDiv = document.createElement("div");
          productDiv.className = "product-item";
          productDiv.innerHTML = `
            <img src="${product.productImage}" alt="${product.productName}" style="width:100px;height:100px;">
            <p><strong>${product.productName}</strong></p>
            <p>Price: ₹${product.productPrice}</p>
            <button onclick="deleteProduct(${product.id})">Delete</button>
            <hr>
          `;
          checklistDiv.appendChild(productDiv);
        });
      })
      .catch((error) => {
        console.error("Error fetching product list:", error);
      });
  }
  
  function deleteProduct(id) {
    if (confirm("Are you sure you want to delete this product?")) {
      fetch(`http://localhost:8080/api/products/delete/${id}`, {
        method: "DELETE",
      })
        .then((response) => {
          if (!response.ok) throw new Error("Failed to delete product");
          loadProductChecklist(); // Refresh checklist
        })
        .catch((error) => {
          console.error("Error deleting product:", error);
        });
    }
  }
  