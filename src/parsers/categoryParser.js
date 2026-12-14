function parseCategories(categoriesData){
    const categories = JSON.parse(categoriesData);

    return categories;
}
module.exports = parseCategories;