// =====================================================
//  Interactive menu for the 6 tasks
//  Run with: node main.js
// =====================================================

const readline = require("readline");
const { isLeapYear, getAgeCategory, getTicketPrice, getClothingAdvice } = require("./decisionMaking");
const { fibonacci, fibonacciMemo, isPalindrome, power, fastPower } = require("./recursion");

const rl = readline.createInterface({ input: process.stdin });
const lines = rl[Symbol.asyncIterator]();

async function ask(question) {
  process.stdout.write(question);
  const { value, done } = await lines.next();
  if (done) return null;
  if (!process.stdin.isTTY) console.log(value); // shows the answer when the input comes from a file
  return value.trim();
}

// Converts the answer into a number, or throws a clear error
function toNumber(answer, what) {
  const value = Number(answer);
  if (answer === "" || answer === null || Number.isNaN(value)) {
    throw new Error(`"${answer}" is not a valid ${what}`);
  }
  return value;
}

const MENU = `
===== Decision Making & Recursion =====
 Decision making (if-else / switch)
  1. Leap year checker
  2. Movie ticket price
  3. Weather clothing adviser
 Recursion
  4. Fibonacci number
  5. Palindrome checker
  6. Power function
  0. Exit`;

async function main() {
  while (true) {
    console.log(MENU);
    const choice = await ask("Choose an option: ");
    if (choice === null) break;

    try {
      switch (choice) {
        case "1": {
          const year = toNumber(await ask("Year: "), "year");
          console.log(`${year} ${isLeapYear(year) ? "IS" : "is NOT"} a leap year.`);
          break;
        }
        case "2": {
          const age = toNumber(await ask("Your age: "), "age");
          console.log(`Category: ${getAgeCategory(age)} -> ticket price: $${getTicketPrice(age)}`);
          break;
        }
        case "3": {
          const temperature = toNumber(await ask("Current temperature (°C): "), "temperature");
          const rain = (await ask("Is it raining? (yes/no): ")).toLowerCase();
          let isRaining;
          switch (rain) {
            case "yes": case "y": case "oui":
              isRaining = true;
              break;
            case "no": case "n": case "non":
              isRaining = false;
              break;
            default:
              throw new Error('Please answer "yes" or "no"');
          }
          console.log(getClothingAdvice(temperature, isRaining));
          break;
        }
        case "4": {
          const n = toNumber(await ask("n: "), "number");
          // The simple version is too slow above ~35, so the memoized one is used
          const value = n <= 30 ? fibonacci(n) : fibonacciMemo(n);
          console.log(`fib(${n}) = ${value}`);
          break;
        }
        case "5": {
          const text = await ask("Text: ");
          console.log(`"${text}" ${isPalindrome(text) ? "IS" : "is NOT"} a palindrome.`);
          break;
        }
        case "6": {
          const base = toNumber(await ask("Base: "), "number");
          const exponent = toNumber(await ask("Exponent (integer): "), "exponent");
          const value = Math.abs(exponent) <= 1000 ? power(base, exponent) : fastPower(base, exponent);
          console.log(`${base}^${exponent} = ${value}`);
          break;
        }
        case "0":
          console.log("Goodbye!");
          rl.close();
          return;
        default:
          console.log("Invalid option, choose a number between 0 and 6.");
      }
    } catch (error) {
      console.log(`Error: ${error.message}`);
    }
  }
  rl.close();
}

main();
