function findMatchingProducts(products, categoryIds){
    const categorySet = new Set(categoryIds);

    const matchingProducts = products.filter(product => {
        return (
            categorySet.has(product.categoryId) && product.available === true
        );
    });

    return matchingProducts;
}

module.exports = findMatchingProducts;