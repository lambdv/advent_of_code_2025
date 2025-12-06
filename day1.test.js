// const jest = require("@jest");

const { turnDial, crackPassword } = require("./day1");

describe("turnDial", () => {
  test("base example", () => {
    let s = 11;
    let code = "R8";
    expect(turnDial(s, code)).toBe(19);
  });

  test("edge cases", () => {
    expect(turnDial(80, "R20")).toBe(0);
    expect(turnDial(0, "L10")).toBe(90);
  });
  test("given example", () => {
    let start = 50;
    const codes = [
      "L68",
      "L30",
      "R48",
      "L5",
      "R60",
      "L55",
      "L1",
      "L99",
      "R14",
      "L82",
    ];
    for (let code of codes) {
      const direction = code[0];
      const amount = Number(code.substring(1, code.length));
      expect(`${direction}${amount}`).toBe(code);
    }
  });
  test("crack Password integration with given example", () => {
    let start = 50;
    const arr = [
      "L68",
      "L30",
      "R48",
      "L5",
      "R60",
      "L55",
      "L1",
      "L99",
      "R14",
      "L82",
    ];
    expect(crackPassword(start, arr)).toBe(3);
  });
});
