function parseProducts(productsData){
    const products = JSON.parse(productsData);

    return products;
}

module.exports = parseProducts;