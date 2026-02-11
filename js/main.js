class Product {
  constructor(name, price, year) {
    this.name = name;
    this.price = price;
    this.year = year;
  }
}

class UI {
  addProduct(product) {
    const productList = document.getElementById("product-list");
    const element = document.createElement("div");
    element.innerHTML = `
      <div class="card text-center mb-4">
        <div class="card-body">
          <strong>Nombre Producto:</strong> ${product.name}
          <strong>Precio Producto:</strong> ${product.price}
          <strong>Año Producto:</strong> ${product.year}
          <a href="#" class="btn btn-danger" name="borrar">
            Borrar
          </a>
        </div>
      </div>
      `;

    productList.appendChild(element);
  }
  resetForm() {
    document.getElementById("product-form").reset();
  }
  deleteProduct(element) {
    if (element.name === "borrar") {
      element.parentElement.parentElement.parentElement.remove();
    }
  }
  showMessages(message, classCSS) {
    const div = document.createElement("div")
    div.className = `alert alert-${classCSS} mt-4`
    div.appendChild(document.createTextNode(message))
    //Show in DOM
    const container = document.querySelector('.container')
    const app = document.getElementById('app')
    container.insertBefore(div, app)
    setTimeout(()=>{
        document.querySelector(".alert").remove();
    }, 3000)
}

}

//Events del DOM
document.getElementById("product-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const price = document.getElementById("price").value.trim();
  const year = document.getElementById("year").value.trim();

  const product = new Product(name, price, year);
  const ui = new UI();

  ui.addProduct(product);
  ui.resetForm();
  ui.showMessages("Producto Agregado", "success")
});

document.getElementById("product-list").addEventListener("click", (e) => {
  const ui = new UI();
  ui.deleteProduct(e.target);
});
