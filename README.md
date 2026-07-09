# Swag Labs UI Automation Test Suite

## Overview

This project contains automated UI tests for the Swag Labs demo application using Playwright with TypeScript.

The suite validates both positive and negative user scenarios to ensure the application's login and checkout functionality behaves as expected.

**Application Under Test**

https://www.saucedemo.com/

---

# Test Scenarios

### Happy Path

- Login using valid credentials
- Verify successful login
- Add two products to the shopping cart
- Verify cart badge count
- Proceed to checkout
- Complete checkout with valid customer information
- Verify successful order confirmation

### Unhappy Paths

#### Invalid Login

- Attempt login using invalid credentials
- Verify appropriate error message is displayed

#### Checkout Validation

- Login successfully
- Add an item to the cart
- Attempt checkout without entering required customer information
- Verify validation error is displayed

---

# Project Structure

```
project-root
│
├── tests/
│   └── swaglabs.spec.ts
│
├── playwright.config.ts
├── package.json
├── README.md
└── node_modules/
```

---

# Prerequisites

- Node.js (v18 or later recommended)
- npm
- Git (optional)

---

# Installation

Clone the repository

```bash
git clone <repository-url>
```

Navigate into the project

```bash
cd <repository-name>
```

Install dependencies

```bash
npm install
```

Install Playwright browsers

```bash
npx playwright install
```

---

# Running the Test Suite

Run all tests

```bash
npx playwright test
```

Run a specific test file

```bash
npx playwright test tests/swaglabs.spec.ts
```

Run in headed mode

```bash
npx playwright test --headed
```

Open the Playwright HTML Report

```bash
npx playwright show-report
```

---

# Tools Used

## Playwright

Playwright was selected because it offers:

- Fast and reliable browser automation
- Built-in assertions
- Automatic waiting
- Cross-browser support
- Excellent debugging capabilities
- Simple test runner and reporting

These features make Playwright well-suited for end-to-end UI testing of modern web applications.

---

# UI Testing vs API Testing

## UI Layer

The following scenarios were automated through the UI because they validate the complete user experience:

- User authentication
- Product selection
- Shopping cart functionality
- Checkout process
- Form validation
- Error message verification

Testing these through the UI ensures that the application behaves correctly from the end user's perspective.

## API Layer

If API access were available, the following functionality would be better suited for API testing:

- User authentication
- Product retrieval
- Cart creation
- Checkout request
- Order confirmation

API tests execute faster, are easier to maintain, and isolate backend functionality without relying on browser interactions.

The UI tests would then focus primarily on validating the customer journey and visual behavior.

---

# Future Improvements

Given more time, the following improvements would be implemented:

- Apply the Page Object Model (POM) design pattern
- Store test data in external JSON fixtures
- Add environment configuration support
- Execute tests across multiple browsers
- Capture screenshots on failure
- Add video recording for failed tests
- Integrate reporting tools such as Allure
- Configure CI/CD execution using GitHub Actions
- Add API tests for backend validation
- Improve reusable helper functions to reduce duplicated code

---

# AI Tooling

AI was used as a development assistant to improve productivity.

It assisted with:

- Reviewing Playwright syntax
- Improving code readability
- Suggesting documentation structure
- Refining test descriptions and comments

All generated content was reviewed before use.

Several suggestions were modified to:

- Match Playwright best practices
- Improve assertion accuracy
- Simplify selectors
- Ensure the final implementation reflected my own understanding of the framework

---

# Test Credentials

Valid Username

```
standard_user
```

Valid Password

```
secret_sauce
```

---

# Author

Rhealyn Tugagao
QA Automation Engineer
