# Compound Interest Calculator

## Objective

Create a beginner-friendly JavaScript program that calculates compound interest from predefined static variables using arithmetic operators and displays the result using `console.log()`.

## Formula

```text
A = P(1 + r / n)^(nt)
Compound Interest = A - P
```

## Variable Explanations

- **A (Amount):** Final accumulated amount after interest is added.
- **P (Principal):** Initial amount invested or borrowed.
- **r (Rate of Interest):** Annual interest rate in decimal form (for example, `8%` = `0.08`).
- **n (Compounding Frequency):** Number of times interest is compounded per year (`4` for quarterly).
- **t (Time):** Total duration in years (`3` years).

## Technologies Used

- **HTML5:** Page structure, semantic elements, and responsive viewport meta tag.
- **CSS3:** Simple light styling, readable typography, and responsive media queries.
- **JavaScript:** Variable declarations, arithmetic operators, exponentiation (`**`), `console.log()`, and DOM text updates.

## Project Folder Structure

```text
Compound-Interest-Calculator/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run the Project

1. Open the `Compound-Interest-Calculator` folder.
2. Open `index.html` in any web browser (such as Chrome, Edge, or Firefox).

## How to View the Console Output

1. With `index.html` open in your browser, press `F12` (or `Ctrl + Shift + J` on Windows / `Cmd + Option + J` on Mac) to open **Developer Tools**.
2. Click the **Console** tab.
3. Reload the page (`F5` or `Ctrl + R`) if needed to see the logged calculation output.

## Sample Output

```text
Principal (P): 10000
Annual Rate (r): 0.08
Compounding Frequency (n): 4
Time in Years (t): 3
Final Amount (A): 12682.42
Compound Interest after 3 years: 2682.42
```

## Learning Outcomes

- Declaring predefined variables in JavaScript.
- Converting percentage rates to decimal values.
- Applying arithmetic and exponentiation (`**`) operators in JavaScript.
- Distinguishing between Final Amount (`A`) and Compound Interest (`A - P`).
- Linking external CSS and JavaScript files to an HTML5 page.
- Inspecting `console.log()` output in browser Developer Tools.
