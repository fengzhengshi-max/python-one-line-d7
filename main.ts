import { mkdirSync, writeFileSync } from "node:fs";

// One line of Python that finds every Armstrong (narcissistic) number below
// 100000: a number equal to the sum of its own digits, each raised to the
// power of how many digits it has. 153 = 1^3 + 5^3 + 3^3, 9474 = 9^4 + 4^4
// + 7^4 + 4^4, and the range reaches the five-digit rarities 54748, 92727
// and 93084. No imports, no input files, just a comprehension that turns
// a number-theory curiosity into a one-line search.
const line =
  "print([n for n in range(1,100000) if n==sum(int(d)**len(str(n)) for d in str(n))])";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
