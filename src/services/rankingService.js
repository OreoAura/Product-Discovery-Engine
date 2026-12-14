function rankProducts(products, maxResults){
    const rankedProducts = [...products];
    rankedProducts.sort((a,b) => {
        return b.rating - a.rating;
    });
    return rankedProducts.slice(0, maxResults);
}

module.exports = rankProducts;