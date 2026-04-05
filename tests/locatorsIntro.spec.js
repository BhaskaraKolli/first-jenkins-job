import { test } from "@playwright/test";

test("Simple Google Test", async ({ page }) => {
    //test code goes here

    await page.goto("https://www.google.com");
    await page.waitForTimeout(3000);

    //let searchBox = page.locator("//textarea[@class='gLFyf']");

    //let searchBox = page.locator("//textarea[@id='APjFqb' and @name='q']");

    let searchBox = page.locator("textarea#APjFqb");

    await searchBox.fill("CYDEO");

    await page.waitForTimeout(3000);

    searchBox.press("Enter");

    await page.waitForTimeout(3000);
});
