function parseRequests(requestData) {
    if(! requestData.trim()) {
        return {
            requests: [],
            errors: []
        };
    }

    const requestLines = requestData.trim().split(/\r?\n/);

    const requests = [];
    const errors = [];

    requestLines.forEach((line, index) => {

        try {
            const request = JSON.parse(line);
            requests.push(request);
        }
        catch(error) {
            errors.push({
                line: index + 1,
                message: `Invalid JSON in request.jsonl: ${error.message}`
            });
        }
    });

    return {
        requests,
        errors
    };
}

module.exports = parseRequests;