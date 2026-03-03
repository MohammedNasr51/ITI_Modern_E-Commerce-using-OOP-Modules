// nav for categories to filter products list and to show all products matching the category

export default class Nav {
  constructor(categoriesArray) {
    this.categories = categoriesArray;
  }
  render() {
    const ul = document.createElement("ul");
    this.categories.forEach((category) => {
      const li = document.createElement("li");
      li.textContent = category;
      li.addEventListener("click", () => {
        const event = new CustomEvent("categorySelected", { detail: category });
        document.dispatchEvent(event);
        li.classList.toggle("active");
        ul.querySelectorAll("li").forEach((sibling) => {
          if (sibling !== li) {
            sibling.classList.remove("active");
          }
        });
      });
      ul.appendChild(li);
    });
    return ul;
  }
}
