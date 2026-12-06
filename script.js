// Compound Interest Calculator
// Formula: A = P * (1 + r / n) ^ (n * t)
// Compound Interest = A - P

// 1. Predefined static variables
const principal = 10000;          // P: Initial principal amount
const annualRatePercent = 8;      // Annual interest rate in percentage (8%)
const compoundingFrequency = 4;   // n: Compounded 4 times per year (quarterly)
const timeInYears = 3;            // t: Time in years

// 2. Convert annual percentage rate to decimal
const annualRate = annualRatePercent / 100;

// 3. Calculate Final Amount (A) using arithmetic and exponentiation operators
const finalAmount = principal * (1 + annualRate / compoundingFrequency) ** (compoundingFrequency * timeInYears);

// 4. Calculate Compound Interest (A - P)
const compoundInterest = finalAmount - principal;

// 5. Display the calculated results in the browser console
console.log("Principal (P):", principal);
console.log("Annual Rate (r):", annualRate);
console.log("Compounding Frequency (n):", compoundingFrequency);
console.log("Time in Years (t):", timeInYears);
console.log("Final Amount (A):", finalAmount.toFixed(2));
console.log("Compound Interest after " + timeInYears + " years:", compoundInterest.toFixed(2));

// 6. Display values and calculated results on the webpage
document.getElementById("display-principal").textContent = principal;
document.getElementById("display-rate").textContent = annualRatePercent + "% (" + annualRate + ")";
document.getElementById("display-frequency").textContent = compoundingFrequency + " times / year";
document.getElementById("display-time").textContent = timeInYears + " years";
document.getElementById("display-amount").textContent = finalAmount.toFixed(2);
document.getElementById("display-interest").textContent = compoundInterest.toFixed(2);
