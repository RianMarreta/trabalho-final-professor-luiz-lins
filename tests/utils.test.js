const { soma } = require("../src/utils");
test("soma dois números", () => {
  expect(soma(2, 3)).toBe(5);
});