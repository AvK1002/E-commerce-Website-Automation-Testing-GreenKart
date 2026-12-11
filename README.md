# GreenKart End-to-End Test Automation Framework

An end-to-end test automation framework built with **Playwright** and **JavaScript** using the **Page Object Model (POM)** design pattern for the GreenKart e-commerce application.

---

## Key Features

* **Page Object Model (POM):** Separates UI locators and page interactions from test logic across Homepage, Cart, Deals, and Flight Booking modules.
* **Data-Driven & Configurable:** Externalizes test inputs in JSON (`testData.json`) and environment configurations via `.env` variables.
* **Custom Fixtures & Utilities:** Uses Playwright fixtures for page object injection alongside reusable helpers for automatic failure screenshot capture.
* **Comprehensive Test Coverage:** Automates 29+ positive, negative, and boundary test scenarios covering search filtering, dynamic cart calculations, multi-tab navigation, and form validations.
* **Allure Reporting:** Integrates `allure-playwright` to attach execution statuses, failure screenshots, video recordings, and Playwright traces.

---

## Project Structure

```text
GreenKart_Automation/
│
├── pages/
│   ├── HomePage.js
│   ├── CartPage.js
│   ├── DealsPage.js
│   └── FlightBookingPage.js
│
├── tests/
│   ├── homepage/
│   │   ├── homePage.spec.js
│   │   └── searchProduct.spec.js
│   ├── cart/
│   │   ├── addToCart.spec.js
│   │   ├── removeFromCart.spec.js
│   │   └── cartValidation.spec.js
│   ├── navigation/
│   │   └── navigation.spec.js
│   └── flight-booking/
│       └── flightBooking.spec.js
│
├── test-data/
│   └── testData.json
│
├── fixtures/
│   └── testFixtures.js
│
├── utils/
│   ├── commonUtils.js
│   └── screenshot.js
│
├── screenshots/
├── .env
├── .gitignore
├── playwright.config.js
└── package.json
```

---

## Prerequisites

* **Node.js** (v18 or higher)
* **npm** (comes bundled with Node.js)

---

## Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd GreenKart_Automation
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

4. **Configure environment variables:**
   Create a `.env` file in the project root and add the base URL:
   ```env
   BASE_URL=https://rahulshettyacademy.com
   ```

---

## Running Tests & Generating Reports

* **Run all tests (headless):**
  ```bash
  npx playwright test
  ```

* **Run tests in headed mode:**
  ```bash
  npx playwright test --headed
  ```

* **Run a specific test module:**
  ```bash
  npx playwright test tests/cart
  ```

* **Generate and open the Allure report:**
  ```bash
  npx allure generate allure-results --clean -o allure-report
  npx allure open allure-report
  ```

---

## Tech Stack

* **Automation Framework:** Playwright (`@playwright/test`)
* **Language:** JavaScript (Node.js)
* **Design Pattern:** Page Object Model (POM) + Custom Fixtures
* **Reporting:** Allure Report (`allure-playwright`, `allure-commandline`)
* **Environment Management:** `dotenv`
