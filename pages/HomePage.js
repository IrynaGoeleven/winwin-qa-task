const { expect } = require("@playwright/test");

exports.HomePage = class HomePage {
  constructor(page) {
    this.page = page;

    // --- Guests Dropdown Trigger ---
    this.guestsDropdownTrigger = page.locator(
      '[data-wwt-id="guests-select__open--button"]:visible',
    );

    // --- Adults Locators ---
    this.adultsPlusBtn = page
      .locator('[data-wwt-id="number-counter__plus--button"]')
      .nth(0);

    this.adultsCountDisplay = page
      .locator('[data-wwt-id="number-counter__input--input"]')
      .nth(0);

    // --- Pets Locators ---
    this.petsPlusBtn = page
      .locator('[data-wwt-id="number-counter__plus--button"]')
      .nth(2);

    this.petTypeDropdown = page.locator(
      '[data-wwt-id="guests-select__pet-type--select"]',
    );
    this.petWeightDropdown = page.locator(
      '[data-wwt-id="guests-select__pet-weight--select"]',
    );
  }

  async goto() {
    console.log("Navigating to WinWin.travel...");
    await this.page.goto("https://winwin.travel", { waitUntil: "networkidle" });
    await this.page.waitForSelector(
      '[data-wwt-id="guests-select__open--button"]',
      { state: "visible", timeout: 15000 },
    );

    const cookieButtons = ["Accept all", "Deny", "No, adjust"];
    for (const label of cookieButtons) {
      const cookieBtn = this.page
        .locator(`button:has-text("${label}")`)
        .first();
      if ((await cookieBtn.count()) && (await cookieBtn.isVisible())) {
        console.log(`Dismissing cookie banner with: ${label}`);
        await cookieBtn.click();
        await this.page.waitForTimeout(500);
        break;
      }
    }
  }

  async openGuestsDropdown() {
    console.log("Opening guests dropdown...");
    await this.guestsDropdownTrigger.waitFor({
      state: "visible",
      timeout: 15000,
    });
    await this.guestsDropdownTrigger.click({ timeout: 15000 });
    await this.page.waitForSelector(
      '[data-wwt-id="number-counter__plus--button"]',
      { state: "visible", timeout: 15000 },
    );
  }

  async clickAddAdult() {
    await this.adultsPlusBtn.click();
  }

  async isAdultPlusButtonEnabled() {
    return await this.adultsPlusBtn.isEnabled();
  }

  async addPet() {
    console.log("Adding a pet...");
    await this.petsPlusBtn.click();
  }

  async setPetDetails(type, weight) {
    console.log(`Setting pet details: ${type}, ${weight}`);

    // Click the type dropdown and choose the option from the visible popup
    await this.petTypeDropdown.click();
    const petTypeOption = this.page
      .locator("role=option", { hasText: type })
      .first();
    await petTypeOption.waitFor({ state: "visible", timeout: 10000 });
    await petTypeOption.click();

    if (type !== "Other" && weight) {
      await this.petWeightDropdown.click();
      const petWeightOption = this.page
        .locator("role=option", { hasText: weight })
        .first();
      await petWeightOption.waitFor({ state: "visible", timeout: 10000 });
      await petWeightOption.click();
      await expect(this.petWeightDropdown).toHaveText(weight, {
        timeout: 10000,
      });
    }
  }
};
