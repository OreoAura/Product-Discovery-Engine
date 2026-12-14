function validateRequest(request, categories){
    if(!request.requestId) {
        return {
            valid : false,
            message: "Request ID is missing"
        };
    }

    const categoryExists = categories.some(
        category => category.categoryId === request.categoryId
    );
    
    if(! categoryExists){
        return {
            valid : false,
            message: "Invalid categoryId"
        };
    }

    if(!Number.isInteger(request.maxResults) || request.maxResults <= 0){
        return {
            valid : false,
            message: "Max Results must be positive integer"
        };
    }
    return {
        valid : true,
        message : "Request is valid"
    };
}

module.exports = validateRequest;