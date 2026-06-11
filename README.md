# Checkpoint: Decision Making & Recursive Algorithms

Solutions to the GoMyCode checkpoint covering `if-else` decision making and recursive algorithms in JavaScript.

---

## Tasks

### Decision Making

#### 1. Leap Year Checker
Determines whether a given year is a leap year using the following rules:
- Divisible by **400** → leap year
- Divisible by **100** but not 400 → not a leap year
- Divisible by **4** → leap year
- Otherwise → not a leap year

```js
isLeapYear(2000); // true
isLeapYear(1900); // false
isLeapYear(2024); // true
```

#### 2. Ticket Pricing
Returns the movie ticket price based on the viewer's age:
- **Children** (age ≤ 12) → $10
- **Teenagers** (age 13–17) → $15
- **Adults** (age ≥ 18) → $20

```js
getTicketPrice(8);  // { category: 'Child',    price: 10 }
getTicketPrice(15); // { category: 'Teenager', price: 15 }
getTicketPrice(25); // { category: 'Adult',    price: 20 }
```

#### 3. Weather Clothing Adviser
Advises what to wear based on temperature (°C) and whether it is raining:
- ≤ 0°C → heavy winter coat, scarf, gloves, boots
- 1–10°C → thick jacket and warm layers
- 11–20°C → light jacket or hoodie
- > 20°C → t-shirt and light clothing
- Raining → adds umbrella and waterproof shoes reminder

```js
clothingAdvice(5, true);   // "Wear a thick jacket... Don't forget an umbrella..."
clothingAdvice(22, false); // "T-shirt and shorts or light clothing will do."
```

---

### Recursion

#### 4. Fibonacci Sequence
Recursively generates the nth Fibonacci number. The sequence starts `0, 1, 1, 2, 3, 5, 8, …`

**Base cases:** `fibonacci(0) = 0`, `fibonacci(1) = 1`  
**Recursive step:** `fibonacci(n) = fibonacci(n-1) + fibonacci(n-2)`

```js
fibonacci(0);  // 0
fibonacci(6);  // 8
fibonacci(10); // 55
```

#### 5. Palindrome Checker
Recursively checks if a string is a palindrome, ignoring spaces, punctuation, and capitalisation.

**Base case:** string of length 0 or 1 is always a palindrome.  
**Recursive step:** compare first and last characters, then recurse on the inner substring.

```js
isPalindrome("racecar");                    // true
isPalindrome("A man a plan a canal Panama"); // true
isPalindrome("hello");                      // false
```

#### 6. Power Function
Recursively calculates `base ^ exponent`. Handles zero and negative exponents.

**Base case:** `power(base, 0) = 1`  
**Recursive step:** `power(base, n) = base * power(base, n-1)`

```js
power(2, 10); // 1024
power(3, 4);  // 81
power(5, 0);  // 1
power(2, -3); // 0.125
```

---

## Running the Code

```bash
node solutions.js
```

## File Structure

```
.
├── solutions.js   # All task implementations and sample output
└── README.md
```
