function product(name,category,price){
    this.name = name;
    this.category = category;
    this.price = price;
}
const product1 = new product("phone","poco",32000);
const product2 = new product("laptop","hp",52000);
const product3 = new product("tablet","apple",62000);
const product4 = new product("headphone","sony",12000);
const product5 = new product("watch","xiomi",22000);
const products = [
    product1,
    product2,
    product3,
    product4,
    product5
]
export default products;
