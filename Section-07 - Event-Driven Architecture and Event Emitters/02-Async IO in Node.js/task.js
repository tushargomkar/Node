const fs = require("fs");
console.log("1");
const a = fs.readFileSync("./file.txt", "utf8");
console.log("2 sync done");
fs.readFile("./file.txt", "utf8", () => console.log("3 async done"));
console.log("4");