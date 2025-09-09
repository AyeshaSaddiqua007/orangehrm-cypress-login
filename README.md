# OrangeHRM Login Automation (Cypress POM)

## Project Overview
This project automates the login functionality of the open-source [OrangeHRM demo application](https://opensource-demo.orangehrmlive.com/) using **Cypress** with a **Page Object Model (POM)** design pattern.

It validates that the login screen works correctly, securely, and meets expected business behavior.

---

## Tools & Technologies
- **Cypress** (End-to-End Testing Framework)  
- **JavaScript** (ES6 Modules)  
- **Page Object Model (POM)** for maintainable and reusable code  
- **VS Code** for development  

---

## Project Structure
cypress-login-tests/
cypress/
e2e/
login.cy.js # Login test specifications
support/
pages/
LoginPage.js # Login page object
DashboardPage.js # Dashboard page object
cypress.config.js # Cypress configuration

---

## Covered Test Scenarios / Paths
- **Valid Login:** Correct username (`Admin`) and password (`admin123`) → navigates to dashboard  
- **Invalid Login:** Wrong password or whitespace in username → shows `Invalid credentials`  
- **Empty Fields:** Shows `Required` validation  
- **Password Field Masking:** Ensures password is hidden  
- **Logout:** Successful login followed by logout → redirects to login page  
- **Username Case Sensitivity:** Lowercase username works (case-insensitive)  
- **Forgot Password:** Navigates to reset password page  
- **Security Checks:** SQL injection and XSS attempts are rejected  

---

## Key Implementation Notes
- **POM Design:** `LoginPage.js` and `DashboardPage.js` separate selectors and actions.  
- **Reusable Methods:** `enterUsername()`, `submit()`, `verifyOnDashboard()`, `getErrorMessage()`  
- **Timeouts:** Added for stable tests with slow page loads  
- **Assertions:** Validate URL redirects and error messages  

---

## How to Run
1. Clone or unzip the project  
2. Install dependencies:
   ```bash
   npm install cypress
Open Cypress Test Runner:

npx cypress open
Run login.cy.js in the Cypress GUI

Outcome
All login paths are fully automated

Security and validation scenarios are covered

POM design ensures maintainability for future tests



