// header component contains a header title and a list of categories to filter prodcuts list

export default class Header{
    constructor(){

    }
    render() { 
        const title = document.createElement("h1");
        title.textContent = "ITI Store";
        return title;
    }
}