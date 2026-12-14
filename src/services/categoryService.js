function getAllDescendantCategories(categoryId, categories){
    const queue = [categoryId];

    const result = [];

    while(queue.length > 0) {
        const currentCategoryId = queue.shift();

        result.push(currentCategoryId);
        const children = categories.filter(
            category => category.parentId === currentCategoryId
        );

        children.forEach(child => {
            queue.push(child.categoryId);
        });
    }
    return result;
}
module.exports = getAllDescendantCategories;