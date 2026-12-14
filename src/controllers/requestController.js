const validateRequest = require("../utils/validation");
const matchProducts = require("../services/matchingService");

function processRequest(request, products, categories) {
    const validationRequest = validateRequest(request, categories);
    if(!validationRequest.valid){
        return {
            success: false,
            requestId : request.requestId,
            message: validationRequest.message
        };
    }
    const result = matchProducts(request, products, categories);
    return {
        success: true,
        requestId: request.requestId,
        products: result.products
    };
}

module.exports = processRequest;