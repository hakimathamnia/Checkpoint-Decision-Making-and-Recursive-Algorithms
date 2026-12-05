// =====================================================
//  Part 1 – Decision Making (if-else and switch)
//  Author: Hakim Athamnia
// =====================================================

// ---------- 1. Leap Year Checker (if-else) ----------
// A year is a leap year if it is divisible by 4,
// but not by 100, unless it is also divisible by 400.
//   2024 -> leap (÷4)       1900 -> not leap (÷100, not ÷400)
//   2000 -> leap (÷400)     2023 -> not leap
function isLeapYear(year) {
  if (!Number.isInteger(year)) {
    throw new Error("The year must be an integer");
  }

  if (year % 400 === 0) {
    return true;
  } else if (year % 100 === 0) {
    return false;
  } else if (year % 4 === 0) {
    return true;
  } else {
    return false;
  }
}

// ---------- 2. Ticket Pricing (if-else + switch) ----------
// if-else finds the age category, then switch gives the price of the category.
function getAgeCategory(age) {
  if (typeof age !== "number" || !Number.isInteger(age) || age < 0 || age > 130) {
    throw new Error("Please enter a valid age (an integer between 0 and 130)");
  }

  if (age <= 12) {
    return "child";
  } else if (age <= 17) {
    return "teenager";
  } else {
    return "adult";
  }
}

function getTicketPrice(age) {
  const category = getAgeCategory(age);

  switch (category) {
    case "child":
      return 10;
    case "teenager":
      return 15;
    case "adult":
      return 20;
    default:
      throw new Error(`Unknown category: ${category}`);
  }
}

// ---------- 3. Weather Clothing Adviser (switch + if-else) ----------
// switch (true) tests each temperature range in order (the first true case wins),
// then if-else adds the advice for the rain.
function getClothingAdvice(temperature, isRaining) {
  if (typeof temperature !== "number" || Number.isNaN(temperature)) {
    throw new Error("The temperature must be a number");
  }

  const advice = [];

  switch (true) {
    case temperature < 0:
      advice.push("a heavy winter coat", "gloves", "a scarf", "a warm hat");
      break;
    case temperature < 10:
      advice.push("a warm coat", "a sweater");
      break;
    case temperature < 20:
      advice.push("a light jacket", "long trousers");
      break;
    case temperature < 28:
      advice.push("a t-shirt", "light trousers or a skirt");
      break;
    default:
      advice.push("light clothes", "a cap", "sunglasses", "do not forget to drink water");
  }

  if (isRaining && temperature < 10) {
    advice.push("waterproof boots", "an umbrella");
  } else if (isRaining) {
    advice.push("a raincoat or an umbrella");
  }

  return `It is ${temperature}°C${isRaining ? " and raining" : ""}. You should wear: ${advice.join(", ")}.`;
}

module.exports = { isLeapYear, getAgeCategory, getTicketPrice, getClothingAdvice };
