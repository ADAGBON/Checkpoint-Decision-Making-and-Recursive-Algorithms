// ============================================================
// DECISION MAKING TASKS
// ============================================================

// --- Task 1: Leap Year Checker ---
function isLeapYear(year) {
  if (year % 400 === 0) return true;
  if (year % 100 === 0) return false;
  if (year % 4 === 0) return true;
  return false;
}

console.log("=== Leap Year Checker ===");
console.log(`2000: ${isLeapYear(2000)}`); // true  (divisible by 400)
console.log(`1900: ${isLeapYear(1900)}`); // false (divisible by 100, not 400)
console.log(`2024: ${isLeapYear(2024)}`); // true  (divisible by 4)
console.log(`2023: ${isLeapYear(2023)}`); // false

// --- Task 2: Ticket Pricing ---
function getTicketPrice(age) {
  if (age <= 12) {
    return { category: "Child", price: 10 };
  } else if (age <= 17) {
    return { category: "Teenager", price: 15 };
  } else {
    return { category: "Adult", price: 20 };
  }
}

console.log("\n=== Ticket Pricing ===");
[8, 15, 25].forEach((age) => {
  const { category, price } = getTicketPrice(age);
  console.log(`Age ${age} → ${category}: $${price}`);
});

// --- Task 3: Weather Clothing Adviser ---
function clothingAdvice(temperature, isRaining) {
  let advice = "";

  if (temperature <= 0) {
    advice = "Wear a heavy winter coat, scarf, gloves, and boots.";
  } else if (temperature <= 10) {
    advice = "Wear a thick jacket and warm layers.";
  } else if (temperature <= 20) {
    advice = "A light jacket or hoodie should be fine.";
  } else {
    advice = "T-shirt and shorts or light clothing will do.";
  }

  if (isRaining) {
    advice += " Don't forget an umbrella and waterproof shoes!";
  }

  return advice;
}

console.log("\n=== Weather Clothing Adviser ===");
console.log(`5°C, raining:   ${clothingAdvice(5, true)}`);
console.log(`22°C, sunny:    ${clothingAdvice(22, false)}`);
console.log(`-3°C, raining:  ${clothingAdvice(-3, true)}`);
console.log(`15°C, no rain:  ${clothingAdvice(15, false)}`);

// ============================================================
// RECURSION TASKS
// ============================================================

// --- Task 4: Fibonacci Sequence ---
function fibonacci(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log("\n=== Fibonacci Sequence ===");
const fibs = Array.from({ length: 10 }, (_, i) => fibonacci(i));
console.log(`First 10 Fibonacci numbers: ${fibs.join(", ")}`);
console.log(`fibonacci(10) = ${fibonacci(10)}`);

// --- Task 5: Palindrome Checker ---
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (cleaned.length <= 1) return true;
  if (cleaned[0] !== cleaned[cleaned.length - 1]) return false;
  return isPalindrome(cleaned.slice(1, -1));
}

console.log("\n=== Palindrome Checker ===");
const testStrings = [
  "racecar",
  "A man a plan a canal Panama",
  "hello",
  "Was it a car or a cat I saw",
  "javascript",
];
testStrings.forEach((s) => {
  console.log(`"${s}" → ${isPalindrome(s)}`);
});

// --- Task 6: Power Function ---
function power(base, exponent) {
  if (exponent === 0) return 1;
  if (exponent < 0) return 1 / power(base, -exponent);
  return base * power(base, exponent - 1);
}

console.log("\n=== Power Function ===");
console.log(`power(2, 10)  = ${power(2, 10)}`);
console.log(`power(3, 4)   = ${power(3, 4)}`);
console.log(`power(5, 0)   = ${power(5, 0)}`);
console.log(`power(2, -3)  = ${power(2, -3)}`);
