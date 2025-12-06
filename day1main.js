const { readCodes, crackPassword } = require("./day1");

const codes = readCodes();
const res = crackPassword(50, codes);
console.log(res);
