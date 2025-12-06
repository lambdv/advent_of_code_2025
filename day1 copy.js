const fs = require("node:fs");

const readCodes = () => {
  try {
    const data = fs.readFileSync("./input.txt", "utf8");
    const codes = data.split("\n").map(line => line.trim()).filter(line => line !== "");
    return codes;
  } catch (err) {
    throw Error(`error reading file: ${err}`);
  }
};

const turnDial = (position, rotation) => {
  const direction = rotation[0];
  const amount = Number(rotation.substring(1, rotation.length));

  const turnR = (x, y) => x + y;
  const turnL = (x, y) => x - y;

  const doTurn = direction == "R" ? turnR : turnL;

  let new_pos = doTurn(position, amount);

  // Wrap around: dial is circular 0-99
  // Use modulo arithmetic to handle wrapping correctly
  // For negative: JavaScript % returns negative, so add 100 then mod
  // For positive: just mod 100
  new_pos = new_pos % 100;
  if (new_pos < 0) {
    new_pos += 100;
  }
  
  return new_pos;
};

const crackPassword = (start, codes) => {
  let current = start;
  let matches = 0;
  for (let code of codes) {
    current = turnDial(current, code);
    if (current === 0) matches++;
  }
  return matches;
};

module.exports = {
  readCodes,
  turnDial,
  crackPassword,
};
