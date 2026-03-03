import Header from "./models/Header.js";
import Nav from "./models/Nav.js";
import ProductsList from "./models/Products.js";
import Product from "./models/Product.js";
import ProductsDataArray from "./data/productsData.js";

const headerContainer = document.getElementById("header");
const navContainer = document.getElementById("nav");
const productsContainer = document.querySelector("#products-list");

const header = new Header();
const nav = new Nav(["All", "Phones", "Laptops", "Accessories"]);
const productsList = new ProductsList();
let category = "All";
headerContainer.appendChild(header.render());
navContainer.appendChild(nav.render());
document.addEventListener("categorySelected", (event) => {
    category = event.detail;
  renderProducts(category);
});
ProductsDataArray.forEach((productData) => {
  const product = new Product(
    productData.name,
    productData.price,
    productData.rating,
    productData.likes,
    productData.imgUrl,
    productData.category,
  );
  productsList.addProduct(product.render());
});

function renderProducts(category) {
  productsContainer.innerHTML = "";
  productsList.getAllProducts(category).forEach((productCard) => {
    productsContainer.appendChild(productCard);
  });
}
renderProducts(category);
