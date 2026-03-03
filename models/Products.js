export default class Products {
  constructor() {
    this.products = [];
  }
  addProduct(product) {
    this.products.push(product);
    }
    
  getAllProducts(category = 'All') {
    return this.products.filter(product => category === 'All' || product.getAttribute('data-category') === category);
  }
}
