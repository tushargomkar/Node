//line feed and craifred code to detech the code for env 

const fs = require('fs');
const dataread = fs.readFileSync('./.env').toString();
let hack = [];
if (dataread.includes('\r\n')) {
  hack = dataread.split('\r\n')
} else if (dataread.includes('\n')) {
  hack = dataread.split('\n');
}
hack.forEach(variable => {
  const [key, value] = variable.split("=");
  console.log(key, value);
  process.env[key] = value;})
  setInterval(() => {
    const a = process.env;
    console.log("hii");
  }, 1000);