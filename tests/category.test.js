const test = require("node:test");
const assert = require("node:assert/strict");

const getAllDescendantCategories = require("../src/services/categoryService");

const categories = [
     { categoryId: "CAT100", name: "Electronics", parentId: null },
    { categoryId: "CAT101", name: "Motors", parentId: "CAT100" },
    { categoryId: "CAT102", name: "DC Motors", parentId: "CAT101" },
    { categoryId: "CAT103", name: "AC Motors", parentId: "CAT101" },
    { categoryId: "CAT104", name: "Mobiles", parentId: "CAT100" }
];

test("Should find all categoris using BFS", () => {
    const result = getAllDescendantCategories("CAT100", categories);

    assert.deepStrictEqual(result, [
        "CAT100",
        "CAT101",
        "CAT104",
        "CAT102",
        "CAT103"
    ]);
});

test("Should find descendants of a specific category", () => {
    const result = getAllDescendantCategories("CAT101",categories);

    assert.deepStrictEqual(result, [
        "CAT101",
        "CAT102",
        "CAT103"
    ]);
});