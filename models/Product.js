export default class Product{
    constructor(name, price, rating,likes,imgUrl,category){
        this.name = name;
        this.price = price;
        this.rating = rating;
        this.likes = likes;
        this.imgUrl = imgUrl;
        this.category = category;
    }
    render() {
        const productCard = document.createElement("div");
        productCard.setAttribute("data-category", this.category);
        productCard.classList.add("product-card");
        const imgContaner = document.createElement("div");
        imgContaner.classList.add("product-image-container");
        const img = document.createElement("img");
        img.src = this.imgUrl;
        img.alt = this.name;
        img.loading = "lazy";
        const productInfo = document.createElement("div");
        productInfo.classList.add("product-info");
        const nameElem = document.createElement("h3");
        nameElem.textContent = this.name;
        const priceElem = document.createElement("p");
        priceElem.classList.add("product-price");
        priceElem.textContent = `$${this.price}`;
        const ratingElem = document.createElement("p");
        ratingElem.classList.add("product-rating");
        ratingElem.textContent = `⭐ ${this.rating}`;
        const likesElem = document.createElement("p");
        likesElem.classList.add("product-likes");
        likesElem.textContent = `❤ ${this.likes}`;
        likesElem.setAttribute("data-likes", this.likes);
        likesElem.addEventListener("click", () => {
            this.likes++;
            likesElem.textContent = `❤ ${this.likes}`;
            likesElem.setAttribute("data-likes", this.likes);
        });
        imgContaner.appendChild(img);
        productInfo.appendChild(nameElem);
        productInfo.appendChild(priceElem);
        productInfo.appendChild(ratingElem);
        productInfo.appendChild(likesElem);
        productCard.appendChild(imgContaner);
        productCard.appendChild(productInfo);
        return productCard;
    }
}

