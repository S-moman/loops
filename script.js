// Count down to 0 from a given nuber

let number = 100;

while (number >= 0) {
  console.log(number);
  number -= 10;
}

// Exercise 1

// Count down from 10 to 1
// let ten = 10;

// while (ten >= 1) {
//     console.log(ten);
//     ten--;
// }

for (let ten = 10; ten >= 1; ten--) {
  console.log(ten);
}

// Output odd number from 1 to 10
// let odd = 1;

// while (odd <= 1) {
//     console.log(ten);
//     ten--;
// }

for (let one = 1; one <= 10; one += 2) {
  console.log(one);
}

//Output even number from 1 to 10.
for (let one = 2; one <= 10; one += 2) {
  console.log(one);
}

//Output multiples of 3, starting at 6 and ending at 60
for (let multi = 6; multi <= 60; multi += 3) {
  console.log(multi);
}

//Output an increasing number of # symbols, from 1 to 7, as shown below
let num = "#";

for (let count = 1; count <= 7; count++) {
  console.log(num);
  num += "#";
}

// Count down to 0 from a given number.
for (let num1 = 30; num1 >= 0; num1--) {
  console.log(num1);
}
let num1 = 30;
while (num1 >= 0) {
  console.log(num1);
  num1--;
}

/// Log integers in multiples of 3 as long as they are less than 35.
for (let num3 = 3; num3 <= 35; num3 += 3) {
  console.log(num3);
}
let num3 = 3;
while (num3 <= 35) {
  console.log(num3);
  num3 += 3;
}

// Print integers in multiples of 5 as long as they are less than 100.
for (let integers = 5; integers < 100; integers += 5) {
  console.log(integers);
}
let integers = 5;
while (integers < 100) {
  console.log(integers);
  integers += 5;
}
/// Print integers between 0 and 20 with the following conditions:

// All numbers divisible by 2 should be multiplied by 3 before they are output.

// All other integers should not be output

let integers1 = 0;
let integers2;

while (integers1 <= 20) {
  integers2 = integers1 * 3;
  console.log(integers2);
  integers1 += 2;
}

// Bonus Logical Question
// Romeo went to the vending machine to buy himself a cookie, which costs $4. He
// paid with a $10 bill, and the vending machine gave him his change in quarters.

// Write a loop that outputs how many quarters Romeo received.
let quart = 25;
let dol = 100;
let cookie = dol * 4;
let romeo = dol * 10;
let count = 0;

for (cookie; cookie < romeo; cookie += quart) {
  count++;
}
console.log(count);

// ALAB 308.3.1 Practical Loops

// Part 1: Fizz Buzz
// Loop through all numbers from 1 to 100.
let num2 = 1;

while (num2 <= 100) {
  console.log(num2);
  num2 += 1;
}
// If a number is divisible by 3, log “Fizz.”
let num4 = 1;

while (num4 <= 100) {
  if (num4 % 3 == 0) {
    console.log("Fizz");
  } else if (num4 % 5 == 0) {
    console.log("Buzz");
  } else if (num4 % 3 == 0 && num4 % 5 == 0) {
    console.log("Fizz Buzz");
  } else  {
    console.log(num4);
  }
  num4 += 1;
}

// Part 2: Prime Time

// Part 3: Feeling Loopy
