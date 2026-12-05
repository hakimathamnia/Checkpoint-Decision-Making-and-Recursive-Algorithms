# Checkpoint – Decision Making and Recursive Algorithms

**Author:** Hakim Athamnia ([@hakimathamnia](https://github.com/hakimathamnia)) · GoMyCode – Low-Level Design and Design Patterns

Solutions in **JavaScript** of the six tasks of the checkpoint. The instructions ask for at least 2 tasks of each part, and I did all 3 of each:

| Part 1 – Decision making (if-else / switch) | Part 2 – Recursion |
|---|---|
| Leap Year Checker | Fibonacci Sequence |
| Ticket Pricing | Palindrome Checker |
| Weather Clothing Adviser | Power Function |

## Files

| File | Content |
|---|---|
| [`decisionMaking.js`](decisionMaking.js) | `isLeapYear`, `getAgeCategory` / `getTicketPrice`, `getClothingAdvice` |
| [`recursion.js`](recursion.js) | `fibonacci` / `fibonacciMemo`, `isPalindrome`, `power` / `fastPower` |
| [`main.js`](main.js) | Interactive menu: the user enters the values (age, temperature, text ...) |
| [`test.js`](test.js) | 29 tests |

```bash
node main.js   # interactive menu
node test.js   # tests
```

## Part 1 – Decision Making

### 1. Leap Year Checker (if-else)

A year is a leap year if it is divisible by 4, but not by 100, unless it is also divisible by 400. I check the **most specific rule first** (400, then 100, then 4), so each `if` only has one simple condition:

```js
if (year % 400 === 0) return true;        // 2000, 1600
else if (year % 100 === 0) return false;  // 1900, 2100
else if (year % 4 === 0) return true;     // 2024, 1996
else return false;                        // 2023
```

### 2. Ticket Pricing (if-else + switch)

| Age | Category | Price |
|---|---|---|
| ≤ 12 | child | $10 |
| 13 – 17 | teenager | $15 |
| ≥ 18 | adult | $20 |

- **if-else** finds the category from the age, because these are ranges.
- **switch** gives the price of each category, because these are exact values.

An invalid age is refused with a clear message: negative, decimal, more than 130 or text.

### 3. Weather Clothing Adviser (switch + if-else)

The user gives the temperature and says if it is raining.
- A `switch (true)` tests the temperature ranges in order (< 0, < 10, < 20, < 28, otherwise), and the first true case wins.
- Then an `if-else` adds the advice for the rain. If it is cold *and* raining, it suggests waterproof boots.

```
Current temperature (°C): 5
Is it raining? (yes/no): yes
It is 5°C and raining. You should wear: a warm coat, a sweater, waterproof boots, an umbrella.
```

## Part 2 – Recursion

Each recursive function has a **base case**, where it stops, and a **recursive case**, where it calls itself on a smaller problem.

### 1. Fibonacci Sequence

`fib(0) = 0`, `fib(1) = 1`, `fib(n) = fib(n - 1) + fib(n - 2)` → 0, 1, 1, 2, 3, 5, 8, 13 …

| Version | Time | Comment |
|---|---|---|
| `fibonacci(n)`: simple recursion | O(2ⁿ) | the same values are computed again and again (`fib(5)` computes `fib(2)` three times) |
| `fibonacciMemo(n)`: recursion + memoization | **O(n)** | each value is computed once and stored in a `Map` |

The memoized version returns a **BigInt**. From `fib(79)`, the result is bigger than 2⁵³, and a normal JavaScript number loses precision: `fib(80)` would give `…684` instead of the exact `23416728348467685`. With BigInt, `fib(100) = 354224848179261915075` is exact.

### 2. Palindrome Checker

The text is first cleaned: lower case, and only letters and digits are kept. So `"A man, a plan, a canal: Panama"` becomes `"amanaplanacanalpanama"`. Then:
- **base cases:** 0 or 1 character left → `true`, first ≠ last → `false`;
- **recursive case:** check the inside of the string, from `left + 1` to `right - 1`.

I used two **indexes** instead of `slice()`, so no new string is created at each call. Time O(n).

### 3. Power Function

| Version | Idea | Time |
|---|---|---|
| `power(base, exp)` | baseᵉˣᵖ = base × base^(exp−1) | O(exp) |
| `fastPower(base, exp)` | exponentiation by squaring: baseᵉˣᵖ = (base^(exp/2))², × base if exp is odd | **O(log exp)** |

Both handle exponent 0 (→ 1) and **negative exponents** (2⁻³ = 1 / 2³ = 0.125). With `fastPower`, 2¹⁰⁰⁰ needs about 10 calls instead of 1,000. It also avoids the "Maximum call stack size exceeded" error with very big exponents.

## Interactive menu (`node main.js`)

```
===== Decision Making & Recursion =====
 Decision making (if-else / switch)
  1. Leap year checker
  2. Movie ticket price
  3. Weather clothing adviser
 Recursion
  4. Fibonacci number
  5. Palindrome checker
  6. Power function
  0. Exit
Choose an option: 2
Your age: 15
Category: teenager -> ticket price: $15
```

The menu itself is a `switch`. Wrong input is caught and explained, and the program keeps running: text instead of a number, invalid age, answer other than yes/no, unknown option.

## Tests (`node test.js`)

The 29 tests cover:
- the leap year rules (÷4, ÷100, ÷400);
- the **limits** of each age category (12/13, 17/18) and of each temperature range;
- invalid inputs;
- the first Fibonacci numbers, and the exact big values with BigInt;
- complex palindromes with punctuation;
- the power function with negative and zero exponents.

They also check that the optimized versions give the same results as the simple ones.

```
All 29 tests passed.
```
