function parseRequests(requestData){
    if(!requestData.trim()){
        return [];
    }
    const requestLines = requestData.trim().split(/\r?\n/);

    const requests = requestLines.map((line, index) => {
        try {
            return JSON.parse(line);
        }
        catch (error){
            throw new Error(
                `Inavlid JSON in requests.jsonl at line ${index + 1}: ${error.message}`
            );
        }
    });


    return requests;
}

module.exports = parseRequests;