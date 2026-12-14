const getAllDescendantCategories = require("./categoryService");
const findMatchingProducts = require("./productService");
const rankProducts = require("./rankingService");

function matchProducts(request, products, categories) {
    const categoryIds = getAllDescendantCategories(request.categoryId, categories);

    const matchingProducts = findMatchingProducts(products, categoryIds);

    const topProducts = rankProducts(matchingProducts, request.maxResults);

    return {
        requestId: request.requestId,
        products: topProducts
    };
}

module.exports = matchProducts;