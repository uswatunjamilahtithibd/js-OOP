import products from "./product.js";
console.log(products);

const productsSort=products.sort((a,b)=>a.price-b.price);
const productsSort1=products.reverse();

console.log(productsSort);
console.log(productsSort1);

const cart = [];
function add_cart(products){
    cart.push(products);
}
add_cart(products[0]);
console.log("current cart:", cart);
