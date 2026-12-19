const path = require("path");
const parseRequests = require("./parsers/requestParser");
const parseProducts = require("./parsers/productParser");
const parseCategories = require("./parsers/categoryParser");
const procsessRequest = require("./controllers/requestController");
const readFile = require("./utils/fileReader");

console.log("Product Discovery Engine Started!");

// Read products.json
const productPath = path.join(__dirname, "../data/products.json");
const productData = readFile(productPath);
const products = parseProducts(productData);

// Read categories.json
const categoriesPath = path.join(__dirname, "../data/categories.json");
const categoriesData = readFile(categoriesPath);
const categories = parseCategories(categoriesData);

console.log("Total products:", products.length);
console.log("Total categories:", categories.categories.length);

const requestPath = path.join(__dirname, "../data/requests.jsonl");
const requestData = readFile(requestPath);
const parsedRequestData = parseRequests(requestData);

const requests = parsedRequestData.requests;
const errors = parsedRequestData.errors;



console.log("Total customer requests: ", requests.length);
console.log("All customer requests: ", requests);

console.log("Total Parsing Errors: ", errors.length);
console.log("Parsing Errors are: ", errors);


requests.forEach(request => {

    console.log("\n-----------------------------");
    console.log("Processing Request:", request.requestId);
    console.log("-----------------------------");

   
    // Step 3: Find matching products
    const result = procsessRequest(
        request,
        products,
        categories.categories
    );

    // Step 4: Display final result
    console.log("Final Result:");
    console.log(JSON.stringify(result, null, 2));

    console.log("Total Parsing Errors: ", errors.length);
    console.log("Parsing Errors are: ", errors);

    //const emptyTest = parseRequests("");
    //console.log("Empty requests test: ", emptyTest);

});











