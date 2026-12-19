const test = require("node:test");
const assert = require("node:assert/strict");

const parseRequest = require("../src/parsers/requestParser");
const processRequest = require("../src/controllers/requestController");

const categories = [
    { categoryId: "CAT100", name: "Electronics", parentId: null },
    {categoryId: "CAT101", name: "Motors", parentId: "CAT100"}
];

test("Should reject a request with an invalid category ID", () => {
    const input = '{"requestId": "R004", "categoryId": "INVALID", "maxresults": 3}';

    const parsedResult = parseRequest(input);

    assert.equal(parsedResult.errors.length, 0);
    assert.equal(parsedResult.requests.length, 1);

    const result = processRequest(
        parsedResult.requests[0],
        [],
        categories
    );

    assert.deepStrictEqual(result, {
        success: false,
        requestId: "R004",
        message: "Invalid categoryId"
    });

});