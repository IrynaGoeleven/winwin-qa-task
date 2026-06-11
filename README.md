# WinWin.travel QA Automation Task

This repository contains the automated test suite for the WinWin.travel Header and Search filter components, built using Playwright and JavaScript.

## 🏗️ Architecture & Design Patterns

This framework implements the **Page Object Model (POM)** to separate UI locators from test logic, ensuring the code is highly readable, maintainable, and resilient to UI changes.

Key strategies used:

- **Dynamic Waiting:** Implemented `waitForSelector` and state checks (visibility, interactability) to handle modern UI libraries (like Radix UI) without relying on hardcoded timeouts.
- **Cookie Consent Handling:** Added automated interception/dismissal of the cookie banner to prevent test flakiness.
- **Locator Resiliency:** Prioritized custom `data-wwt-id` attributes over brittle CSS/XPath selectors.

## ⚙️ Prerequisites

- [Node.js](https://nodejs.org/en/) (v16 or higher)
- npm (comes with Node.js)

## 🚀 Installation & Setup

1. Clone this repository or extract the archive.
2. Navigate to the project root directory in your terminal.
3. Install the project dependencies:
   ```bash
   npm install
   ```
4. Install the Playwright browsers:
   ```bash
   npx playwright install
   ```

## 🧪 Running the Tests

**Run tests in headless mode (background):**

```bash
npx playwright test
```

**Run tests in headed mode (watch the browser execute):**

```bash
npx playwright test --headed
```

**View the HTML Test Report (includes execution logs and steps):**

```bash
npx playwright show-report
```

## 📋 Scenarios Covered

1. **Max Adults Selection:** Validates the guest selector boundary limits and dynamic UI disabled states.
2. **Pets Filter Options:** Iterates through specific pet weights and types, validating multi-step dropdown interactions and UI text updates.
3. **Filters Affect Request:** Validates that interacting with UI filters ("Free cancellation") correctly updates the dynamic `href` search parameters and toggles the active UI state.
