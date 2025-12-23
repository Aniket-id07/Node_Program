console.log("Welcome to Node JS");
console.log("Hello Its Aniket");

console.log("Directiory Name :", __dirname);
console.log("File Name:", __filename);
console.log("Node Version", process.version);
console.log("platform :", process.platform);


const os  = require("os");
console.log("Os Name:",os.type());
console.log("Os Platform:",os.platform());
console.log("Total Memory:",os.totalmem());
