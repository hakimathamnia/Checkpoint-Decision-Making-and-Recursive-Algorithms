// =====================================================
//  Part 2 – Recursion
//  Author: Hakim Athamnia
//  Every recursive function has:
//  - a BASE CASE, where it stops;
//  - a RECURSIVE CASE, where it calls itself on a smaller problem.
// =====================================================

// ---------- 1. Fibonacci Sequence ----------
// 0, 1, 1, 2, 3, 5, 8, 13 ...   fib(n) = fib(n - 1) + fib(n - 2)

// Simple recursive version.
// Time O(2^n): the same values are computed many times
// (fib(5) computes fib(3) twice, fib(2) three times ...). Space O(n) (call stack).
function fibonacci(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error("n must be a non-negative integer");

  if (n <= 1) return n;                       // base cases: fib(0) = 0, fib(1) = 1
  return fibonacci(n - 1) + fibonacci(n - 2); // recursive case
}

// Recursive version with memoization: each value is computed only once
// and stored in a Map. Time O(n), Space O(n).
// It returns a BigInt: from fib(79), the result is bigger than 2^53 and a normal
// JavaScript number would lose precision (fib(80) would give ...684 instead of ...685).
function fibonacciMemo(n, memo = new Map()) {
  if (!Number.isInteger(n) || n < 0) throw new Error("n must be a non-negative integer");

  if (n <= 1) return BigInt(n);
  if (memo.has(n)) return memo.get(n);

  const result = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
  memo.set(n, result);
  return result;
}

// ---------- 2. Palindrome Checker ----------
// Spaces, punctuation and capitalization are ignored:
// "A man, a plan, a canal: Panama" -> "amanaplanacanalpanama" -> palindrome
function cleanText(text) {
  return text.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// Compares the first and the last character, then checks the inside of the string.
// Indexes are used instead of slice(), so no new string is created at each call.
// Time O(n), Space O(n) (call stack).
function isPalindrome(text, left = 0, right = null) {
  if (typeof text !== "string") throw new Error("The input must be a string");

  if (right === null) {
    text = cleanText(text); // cleaned only once, at the first call
    right = text.length - 1;
  }

  if (left >= right) return true;                   // base case: 0 or 1 character left
  if (text[left] !== text[right]) return false;     // base case: mismatch
  return isPalindrome(text, left + 1, right - 1);   // recursive case
}

// ---------- 3. Power Function ----------
// Simple version: base^exp = base × base^(exp - 1).  Time O(exp).
function power(base, exponent) {
  if (!Number.isInteger(exponent)) throw new Error("The exponent must be an integer");

  if (exponent === 0) return 1;                         // base case
  if (exponent < 0) return 1 / power(base, -exponent);  // 2^-3 = 1 / 2^3
  return base * power(base, exponent - 1);              // recursive case
}

// Faster version (exponentiation by squaring): the exponent is divided by 2 at each call.
//   base^exp = (base^(exp/2))²           if exp is even
//   base^exp = base × (base^(exp/2))²    if exp is odd
// Time O(log exp): 2^1000 needs about 10 calls instead of 1000.
function fastPower(base, exponent) {
  if (!Number.isInteger(exponent)) throw new Error("The exponent must be an integer");

  if (exponent === 0) return 1;
  if (exponent < 0) return 1 / fastPower(base, -exponent);

  const half = fastPower(base, Math.floor(exponent / 2));
  return exponent % 2 === 0 ? half * half : base * half * half;
}

module.exports = { fibonacci, fibonacciMemo, cleanText, isPalindrome, power, fastPower };
