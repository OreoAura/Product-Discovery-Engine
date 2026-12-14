const fs = require("fs");

function readFile(filePath){
    try {
        if(!fs.existsSync(filePath)){
            throw new Error(`File not found: ${filePath}`);
        }

        return fs.readFileSync(filePath, "utf-8");
    }
    catch (error) {
        throw new Error(`Unable to read: ${error.message}`);
    }
}

module.exports = readFile;