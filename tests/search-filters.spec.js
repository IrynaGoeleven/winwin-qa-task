const { test, expect } = require("@playwright/test");
const { HomePage } = require("../pages/HomePage");

test.describe("WinWin Search & Filter Scenarios", () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  // --- Scenario 1: Max Adults Selection ---
  test("Verify maximum number of adults can be selected and UI behavior at limit", async () => {
    await homePage.openGuestsDropdown();

    let isEnabled = await homePage.isAdultPlusButtonEnabled();
    let currentClicks = 0;
    const safetyLimit = 30; // Prevents infinite loops if the button never disables

    console.log('Clicking "+" for adults until limit is reached...');

    while (isEnabled && currentClicks < safetyLimit) {
      await homePage.clickAddAdult();
      isEnabled = await homePage.isAdultPlusButtonEnabled();
      currentClicks++;
    }

    // Read the final number on the UI
    const finalCountText = await homePage.adultsCountDisplay.inputValue();
    console.log(`Reached maximum limit at: ${finalCountText} adults.`);

    // Assertions
    expect(currentClicks).toBeLessThan(safetyLimit); // Ensure it actually stopped
    await expect(homePage.adultsPlusBtn).toBeDisabled(); // Validate UI behavior at limit
  });

  // --- Scenario 2: Pets Filter Options ---
  test("Verify all Pets filter options can be selected and UI updates", async () => {
    await homePage.openGuestsDropdown();

    await homePage.addPet();

    const petWeights = [
      "<1 kg",
      "1-5 kg",
      "5-10 kg",
      "10-15 kg",
      "15-20 kg",
      ">20 kg",
    ];

    for (const weight of petWeights) {
      await homePage.setPetDetails("Dog", weight);

      await expect(homePage.petWeightDropdown).toHaveText(weight);
      console.log(`Successfully validated selection state for: Dog, ${weight}`);
    }

    await homePage.setPetDetails("Other", "N/A");
    await expect(homePage.petTypeDropdown).toHaveText("Other");
    console.log("Successfully validated selection state for: Other pet type");
  });

  // --- Scenario 3: Filters Affect Request (Search URL Update) ---
  test("Verify applying filters updates the search URL and UI state", async ({
    page,
  }) => {
    console.log('Applying "Free cancellation" filter...');
    const freeCancellationBtn = page
      .locator('button:has-text("Free cancellation")')
      .first();
    await expect(freeCancellationBtn).toBeVisible();
    await freeCancellationBtn.click();

    const searchLink = page.locator('a:has-text("Search")').first();
    await expect(searchLink).toBeVisible();
    const searchHref = await searchLink.getAttribute("href");
    console.log(`Updated Search href: ${searchHref}`);

    await expect(searchHref).toContain("search.filters");
    await expect(searchHref).toContain("search.filters%5B0%5D.id=18");
    await expect(freeCancellationBtn).toHaveAttribute("data-active", "");
  });
});
