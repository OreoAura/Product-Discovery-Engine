const test = require("node:test");
const assert = require("node:assert/strict");

const parseRequests = require("../src/parsers/requestParser");

test("Should parse all valid JSONL requests", () => {

    const input = [
        '{"requestId":"R001","categoryId":"CAT100","maxResults":3}',
        '{"requestId":"R002","categoryId":"CAT101","maxResults":2}'
    ].join("\n");

    const result = parseRequests(input);

    assert.equal(result.requests.length, 2);
    assert.equal(result.errors.length, 0);

    assert.deepStrictEqual(
        result.requests.map(request => request.requestId),
        ["R001", "R002"]
    );

});

test("Should collect parsing errors and continue processing valid requests", () => {

    const input = [
        '{"requestId":"R001","categoryId":"CAT100","maxResults":3}',
        '{"requestId":',
        '{"requestId":"R003","categoryId":"CAT103","maxResults":2}'
    ].join("\n");

    const result = parseRequests(input);

    assert.equal(result.requests.length, 2);
    assert.equal(result.errors.length, 1);

    assert.deepStrictEqual(
        result.requests.map(request => request.requestId),
        ["R001", "R003"]
    );

    assert.equal(result.errors[0].line, 2);

});
test("Should return empty arrays when input is empty", () => {
    const result = parseRequests("");

    assert.deepStrictEqual(result, {
        requests: [],
        errors: []
    });
});