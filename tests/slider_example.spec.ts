import { test, expect, Locator } from '@playwright/test';

test('Handle horizontal slider drag from left to right', async ({ page }) => {
    await page.goto('https://vinothqaacademy.com/mouse-event/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);

    // 1. Define locators
    const trackLocator: Locator = page.locator('#slider');
    const sliderLocator: Locator = page.locator('#handle_max');
    await trackLocator.scrollIntoViewIfNeeded();

    // 2. Fetch bounding boxes
    const trackBounds = await sliderLocator.boundingBox();
    //const handleBounds = await handleLocator.boundingBox();

    // 3. Null-check protection for strict TypeScript compiling
    if (!trackBounds) {
        throw new Error('Could not find bounding boxes for slider elements.');
    }

    // 4. Calculate coordinates
    const startX: number = trackBounds.x + trackBounds.width / 2;
    const startY: number = trackBounds.y + trackBounds.height / 2;

    // Drag to 75% of the total track width
    const targetPercentage: number = 10;
    const targetX: number = trackBounds.x + (trackBounds.width * targetPercentage);

    // 5. Execute smooth drag action
    await page.mouse.move(startX, startY);
    await page.mouse.down();

    await page.waitForTimeout(2000);
    // Use 'steps' to trigger UI onChange event listeners smoothly
    await page.mouse.move(targetX, startY);
    await page.mouse.up();

    await page.waitForTimeout(2000);
    // 6. Assert the UI updated its value (adjust selector to match your UI)
    //const valueDisplay = page.locator('#sliderStatus');
    //await expect(valueDisplay).not.toHaveText('0');
});
