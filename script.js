// ======================================
// ALAB 308.3.1 - Practical Loops
// ======================================

// ======================================
// Part 1: Fizz Buzz
// ======================================

for (let i = 1; i <= 100; i++) {
  let output = "";

  if (i % 3 === 0) {
    output += "Fizz";
  }

  if (i % 5 === 0) {
    output += " Buzz";
  }

  if (output === "") {
    console.log(i);
  } else {
    console.log(output.trim());
  }
}

// ======================================
// Part 2: Prime Time
// ======================================

let n = 9;

while (true) {
  n++;

  let isPrime = true;

  for (let i = 2; i < n; i++) {
    if (n % i === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) {
    console.log("Next prime number:", n);
    break;
  }
}

// ======================================
// Part 3: Feeling Loopy
// ======================================

let csv =
  "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";

let row = "";
let cell = "";

for (let i = 0; i < csv.length; i++) {
  let char = csv[i];

  if (char === "," || char === "\n") {
    row += cell + " ";
    cell = "";

    if (char === "\n") {
      console.log(row);
      row = "";
    }
  } else {
    cell += char;
  }
}

row += cell;
console.log(row);
