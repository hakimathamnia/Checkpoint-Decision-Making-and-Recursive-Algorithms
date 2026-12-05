// =====================================================
//  Tests of the 6 tasks
//  Run with: node test.js
// =====================================================

const assert = require("assert");
const { isLeapYear, getAgeCategory, getTicketPrice, getClothingAdvice } = require("./decisionMaking");
const { fibonacci, fibonacciMemo, isPalindrome, power, fastPower } = require("./recursion");

let passed = 0;
function test(description, fn) {
  fn();
  console.log(`  ✔ ${description}`);
  passed++;
}

console.log("Leap Year Checker");
test("divisible by 4 -> leap (2024, 1996)", () => {
  assert.strictEqual(isLeapYear(2024), true);
  assert.strictEqual(isLeapYear(1996), true);
});
test("not divisible by 4 -> not leap (2023, 2026)", () => {
  assert.strictEqual(isLeapYear(2023), false);
  assert.strictEqual(isLeapYear(2026), false);
});
test("divisible by 100 but not 400 -> not leap (1900, 2100)", () => {
  assert.strictEqual(isLeapYear(1900), false);
  assert.strictEqual(isLeapYear(2100), false);
});
test("divisible by 400 -> leap (2000, 1600)", () => {
  assert.strictEqual(isLeapYear(2000), true);
  assert.strictEqual(isLeapYear(1600), true);
});
test("invalid year is refused", () => assert.throws(() => isLeapYear(2024.5)));

console.log("\nTicket Pricing");
test("children (age <= 12): $10, including the limits 0 and 12", () => {
  [0, 5, 12].forEach(age => assert.strictEqual(getTicketPrice(age), 10));
});
test("teenagers (13-17): $15, including the limits 13 and 17", () => {
  [13, 15, 17].forEach(age => assert.strictEqual(getTicketPrice(age), 15));
});
test("adults (>= 18): $20, including the limit 18", () => {
  [18, 40, 99].forEach(age => assert.strictEqual(getTicketPrice(age), 20));
});
test("categories", () => {
  assert.strictEqual(getAgeCategory(12), "child");
  assert.strictEqual(getAgeCategory(13), "teenager");
  assert.strictEqual(getAgeCategory(18), "adult");
});
test("invalid ages are refused (-1, 12.5, 200, text)", () => {
  [-1, 12.5, 200, "twelve"].forEach(age => assert.throws(() => getTicketPrice(age)));
});

console.log("\nWeather Clothing Adviser");
test("freezing: winter coat and gloves", () => {
  const advice = getClothingAdvice(-5, false);
  assert.ok(advice.includes("heavy winter coat") && advice.includes("gloves"));
});
test("cold and raining: boots and umbrella", () => {
  const advice = getClothingAdvice(5, true);
  assert.ok(advice.includes("warm coat") && advice.includes("waterproof boots"));
});
test("mild and raining: light jacket and raincoat", () => {
  const advice = getClothingAdvice(15, true);
  assert.ok(advice.includes("light jacket") && advice.includes("raincoat"));
});
test("hot and dry: light clothes, no umbrella", () => {
  const advice = getClothingAdvice(32, false);
  assert.ok(advice.includes("light clothes") && !advice.includes("umbrella"));
});
test("limits between ranges (0, 10, 20, 28)", () => {
  assert.ok(getClothingAdvice(0, false).includes("warm coat"));
  assert.ok(getClothingAdvice(10, false).includes("light jacket"));
  assert.ok(getClothingAdvice(20, false).includes("t-shirt"));
  assert.ok(getClothingAdvice(28, false).includes("light clothes"));
});
test("invalid temperature is refused", () => assert.throws(() => getClothingAdvice("hot", false)));

console.log("\nFibonacci");
test("first values: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34", () => {
  const first = Array.from({ length: 10 }, (_, i) => fibonacci(i));
  assert.deepStrictEqual(first, [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]);
});
test("memoized version gives the same results", () => {
  for (let i = 0; i <= 25; i++) assert.strictEqual(fibonacciMemo(i), BigInt(fibonacci(i)));
});
test("memoized version is fast and exact for big n (BigInt)", () => {
  assert.strictEqual(fibonacciMemo(80), 23416728348467685n);
  assert.strictEqual(fibonacciMemo(100), 354224848179261915075n);
});
test("negative n is refused", () => assert.throws(() => fibonacci(-3)));

console.log("\nPalindrome Checker");
test("simple palindromes", () => {
  ["racecar", "level", "a", ""].forEach(t => assert.strictEqual(isPalindrome(t), true));
});
test("ignores spaces, punctuation and capitalization", () => {
  assert.strictEqual(isPalindrome("A man, a plan, a canal: Panama"), true);
  assert.strictEqual(isPalindrome("Was it a car or a cat I saw?"), true);
  assert.strictEqual(isPalindrome("No 'x' in Nixon"), true);
});
test("not palindromes", () => {
  ["hello", "GoMyCode", "abca"].forEach(t => assert.strictEqual(isPalindrome(t), false));
});

console.log("\nPower Function");
test("positive exponents", () => {
  assert.strictEqual(power(2, 10), 1024);
  assert.strictEqual(power(3, 4), 81);
  assert.strictEqual(power(-2, 3), -8);
});
test("exponent 0 -> 1", () => assert.strictEqual(power(7, 0), 1));
test("negative exponent: 2^-3 = 0.125", () => assert.strictEqual(power(2, -3), 0.125));
test("fast version gives the same results", () => {
  for (let b = -3; b <= 3; b++) {
    for (let e = -5; e <= 12; e++) {
      if (b === 0 && e < 0) continue; // 0^negative = division by 0
      assert.strictEqual(fastPower(b, e), power(b, e));
    }
  }
});
test("fast version handles big exponents: 1.0001^100000", () => {
  assert.ok(Math.abs(fastPower(1.0001, 100000) - Math.pow(1.0001, 100000)) / Math.pow(1.0001, 100000) < 1e-9);
});
test("non-integer exponent is refused", () => assert.throws(() => power(2, 0.5)));

console.log(`\nAll ${passed} tests passed.`);
