StudentShopPortal
Project Overview

StudentShopPortal is a simple JavaScript program that simulates a shop portal with login, age verification, and discount calculation. The program demonstrates the use of conditional statements (if, else if, else), logical operators (&&, ||, !), and basic arithmetic operations in real-world scenarios.

Features

User Login Verification – Only allows access if the username and password are correct.

Age Verification – Ensures the user is 18 years or older to access the portal.

Discount Calculation – Applies discounts based on membership or student status:

Both student & member → 30% discount

Student OR member → 20% discount

Neither → No discount

Final Price Calculation – Calculates the price after applying the discount.

Console Output – Displays login status, age verification, discount applied, and final price.

How it Works

The program checks if the username and password match the predefined values.

If login is successful, it checks if the user is at least 18 years old.

Based on the user's student or member status, it calculates the discount.

The final price is calculated and displayed along with the discount applied.

If any check fails (login or age), an appropriate message is shown.

Usage

Open the project in a JavaScript environment (browser console or Node.js).

Run the code.

Change the variables username, password, age, isStudent, isMember, or price to test different scenarios.

Example Output
Login successful
Age verified
Original price: 500
Discount applied: 20%
Final price: 400

Invalid login details

Login successful
Underage - access denied

Technologies Used

JavaScript (ES6)

Console-based input/output

Conditional statements (if, else if, else)

Logical operators (&&, ||, !)

Learning Outcomes

Understanding decision-making in JavaScript

Using nested conditions

Applying logical operators for complex decisions

Calculating values dynamically based on conditions
