# GreenKart-Playwright-Automation

A JavaScript-based End-to-End (E2E) test automation framework developed using **Playwright** and **Node.js** to automate functional testing of the GreenKart e-commerce application.

The framework follows the **Page Object Model (POM)** design pattern and uses custom Playwright fixtures, reusable utilities, externalized test data, and Allure reporting to improve test maintainability, reusability, and debugging.

## Project Overview

The project focuses on validating essential e-commerce workflows and related browser interactions through automated test scenarios.

### Key Features

- **Page Object Model (POM):** Separates page locators and interactions from test logic using dedicated page classes.
- **Data-Driven Testing:** Stores test inputs and expected results in external JSON files.
- **Environment Configuration:** Uses `.env` variables to manage the application Base URL.
- **Custom Playwright Fixtures:** Provides reusable page objects and test data through fixture injection.
- **Screenshot Utility:** Implements automatic screenshot capture for failed tests.
- **Functional Test Coverage:** Covers homepage validation, product search, shopping cart operations, navigation, and flight-booking workflows.
- **Failure Analysis:** Configures screenshots, video recordings, and Playwright traces for failed tests.
- **Allure Reporting:** Integrates Allure for test execution reporting and debugging information.

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Node.js | JavaScript runtime |
| Playwright | Browser automation and testing |
| Page Object Model | Test framework architecture |
| JSON | External test data management |
| dotenv | Environment variable management |
| Playwright Fixtures | Reusable test setup and dependency injection |
| Allure Report | Test execution reporting |
| Git & GitHub | Version control and project hosting |

## Project Structure

```text
E-commerce-Website-Automation-Testing-GreenKart/
│
├── GreenKart_Automation/
│   │
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── CartPage.js
│   │   ├── DealsPage.js
│   │   └── FlightBookingPage.js
│   │
│   ├── tests/
│   │   ├── homepage/
│   │   │   ├── homePage.spec.js
│   │   │   └── searchProduct.spec.js
│   │   │
│   │   ├── cart/
│   │   │   ├── addToCart.spec.js
│   │   │   ├── removeFromCart.spec.js
│   │   │   └── cartValidation.spec.js
│   │   │
│   │   ├── navigation/
│   │   │   └── navigation.spec.js
│   │   │
│   │   └── flight-booking/
│   │       └── flightBooking.spec.js
│   │
│   ├── test-data/
│   │   └── testData.json
│   │
│   ├── fixtures/
│   │   └── testFixtures.js
│   │
│   ├── utils/
│   │   └── screenshot.js
│   │
│   ├── screenshots/
│   │
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── playwright.config.js
│
├── GreenKart_Initial_Test_Cases.xlsx
├── LICENSE
└── README.md
```

## Framework Architecture

### 1. Page Object Model (POM)

The framework uses the Page Object Model design pattern to maintain a clear separation between page interactions and test execution.

Each page class contains its relevant locators and reusable methods.

| Page Class | Responsibility |
|---|---|
| HomePage.js | Homepage validation, product search, product selection and navigation |
| CartPage.js | Shopping cart operations, item removal and cart validation |
| DealsPage.js | Deals page navigation and web table interactions |
| FlightBookingPage.js | Flight booking form interactions and date selection |

### 2. Externalized Test Data

Test data is maintained in:

`test-data/testData.json`

It includes application details, product information, search inputs, expected results, cart details, navigation information, and flight-booking inputs.

This approach reduces hardcoded test data in test scripts and makes test maintenance easier.

### 3. Environment Configuration

The framework uses the `dotenv` package to load environment-specific configuration.

The Base URL is configured through a `.env` file:

```env
BASE_URL=https://rahulshettyacademy.com
```

The Playwright configuration retrieves the URL using:

```javascript
baseURL: process.env.BASE_URL
```

The `.env` file should be created locally and should not be committed with sensitive configuration values.

### 4. Custom Fixtures

The custom fixture implementation is maintained in:

`fixtures/testFixtures.js`

The framework provides reusable fixtures for:

- `homePage`
- `cartPage`
- `dealsPage`
- `flightBookingPage`
- `data`

These fixtures initialize page objects and provide test data to test cases, reducing repetitive setup code.

### 5. Screenshot Utility

The reusable screenshot functionality is maintained in:

`utils/screenshot.js`

It provides:

- Automatic screenshot capture when tests fail.
- Creation of the screenshot directory when required.
- Unique screenshot filenames.
- Screenshot attachments to test results.

## Test Coverage

The project includes positive, negative, and boundary test scenarios across the implemented modules.

### 1. Homepage Testing

- Verify homepage loading.
- Validate the page title.
- Verify the displayed product count.

### 2. Product Search Testing

- Search for existing products.
- Search for unavailable products.
- Validate random and invalid search inputs.
- Verify search results.
- Validate clearing the search input.
- Test empty search input behaviour.

### 3. Shopping Cart Testing

- Add products to the shopping cart.
- Add multiple products.
- Remove products from the cart.
- Validate product names and quantities.
- Verify individual product prices.
- Validate cart totals and calculations.
- Verify cart-related messages.

### 4. Navigation Testing

- Navigate between application pages.
- Validate Deals page navigation.
- Handle browser tabs and multiple pages.
- Validate navigation to the flight-booking workflow.

### 5. Flight Booking Testing

- Validate flight booking form elements.
- Verify departure and destination selections.
- Validate journey type.
- Handle date selection.
- Verify form submission.
- Test missing and invalid booking details.

The repository also includes the initial test-case documentation in `GreenKart_Initial_Test_Cases.xlsx`.

## Test Execution and Reporting

### Prerequisites

Ensure the following are installed:

- Node.js (v18 or higher)
- npm
- Java runtime for Allure Commandline
- Git

Verify the installations:

```bash
node -v
npm -v
java -version
```

### Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/AvK1002/E-commerce-Website-Automation-Testing-GreenKart.git
```

**2. Navigate to the automation project**

```bash
cd E-commerce-Website-Automation-Testing-GreenKart/GreenKart_Automation
```

**3. Install project dependencies**

```bash
npm install
```

**4. Install Playwright Chromium**

```bash
npx playwright install chromium
```

**5. Create the `.env` file**

Create a `.env` file in the `GreenKart_Automation` directory and configure:

```env
BASE_URL=https://rahulshettyacademy.com
```

### Running Tests

**Execute all test cases**

```bash
npx playwright test
```

**Run tests in headed mode**

```bash
npx playwright test --headed
```

The current Playwright configuration launches Chromium in headed mode by default, with a 1-second slow motion setting.

**Run a specific test module**

```bash
npx playwright test tests/homepage
```

```bash
npx playwright test tests/cart
```

```bash
npx playwright test tests/navigation
```

```bash
npx playwright test tests/flight-booking
```

**Run an individual test file**

```bash
npx playwright test tests/cart/addToCart.spec.js
```

## Playwright Configuration

The framework configuration is maintained in `playwright.config.js`.

Important configurations include:

| Configuration | Setting |
|---|---|
| Test Directory | `tests/` |
| Browser | Chromium |
| Execution Mode | Headed |
| Slow Motion | 1000 ms |
| Test Timeout | 30 seconds |
| Assertion Timeout | 3 seconds |
| Parallel Execution | Disabled |
| Retries | 0 |
| Screenshot | Only on failure |
| Video | Retain on failure |
| Trace | Retain on failure |
| Reporter | List and Allure |

## Failure Handling and Debugging

The framework is configured to capture execution artifacts to help investigate failed test cases.

### Screenshots

Screenshots are automatically captured when a test fails and stored in the dedicated `screenshots/` directory through the custom screenshot utility.

Playwright also has its built-in failure screenshot configuration enabled.

### Video Recordings

Video recording is configured using:

```javascript
video: 'retain-on-failure'
```

This retains video recordings for failed tests.

### Playwright Traces

Trace recording is configured using:

```javascript
trace: 'retain-on-failure'
```

Traces help investigate browser actions, page snapshots, network activity, and test execution behaviour.

## Allure Reporting

The framework integrates Allure using:

- `allure-playwright`
- `allure-commandline`

### Generate the Allure Report

After executing the test cases, generate the report:

```bash
npx allure generate allure-results --clean -o allure-report
```

### Open the Allure Report

```bash
npx allure open allure-report
```

### Allure report screenshot 

<img width="1365" height="506" alt="image" src="https://github.com/user-attachments/assets/0f5c38ab-f3e5-4bc1-b8e9-9ca5f305764e" />


The generated report can be used to review:

- Test execution status.
- Passed and failed test cases.
- Failure details.
- Attached screenshots.
- Video recordings.
- Playwright trace information, when attached to the report.

## Version Control

Git and GitHub are used to maintain the project source code and track changes.

**Repository:** [E-commerce Website Automation Testing – GreenKart](https://github.com/AvK1002/E-commerce-Website-Automation-Testing-GreenKart)

## License

This project is distributed under the GNU General Public License v3.0 (GPL-3.0). Refer to the `LICENSE` file for details.

---

**Developed as a hands-on Playwright automation project to demonstrate end-to-end testing, framework design, reusable components, data-driven testing, and automated test reporting.**
