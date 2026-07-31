import { expect, test } from '@playwright/test'


test('Mouse functions:', async ({ page }) => {
    // await page.goto('https://www.mouseprogram.com/practice.html', { waitUntil: 'domcontentloaded' });
    await page.goto('https://vinothqaacademy.com/mouse-event/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);
    // await page.getByText('Double Click Me').dblclick();

    // console.log(await page.getByText('Success!').isVisible());
    // await page.waitForTimeout(3000);

    // page.getByText('Right Click Me').click({ button: 'right' });
    // await page.waitForTimeout(3000);
    // await expect(page.locator('#contextMenu')).toBeVisible();

    // await page.getByText('Drag Me').dragTo(page.getByText('Drop Here'));
    // await page.waitForTimeout(3000);
    // expect(page.getByText('Dropped Successfully ✅')).toBeVisible();
    // await page.locator('#tooltipTarget').hover(); //.scrollIntoViewIfNeeded()
    // await page.waitForTimeout(3000);
    // //await expect(page.locator('#tooltipStatus')).toHaveText('Tooltip Visible ✅');
    // await expect(page.locator('#tooltipStatus')).toHaveText(/Tooltip Visible/i);

    //page.mouse.wheel(0,500);
    await page.waitForTimeout(3000);
    //const slider = page.getByRole('slider');
    const slider = page.locator('#slider #handle_max');
    await slider.scrollIntoViewIfNeeded();
    await slider.focus();

    if (await page.locator('#sliderValueText').innerText() != '2000') {
        await page.waitForTimeout(3000);
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(3000);
    }
    await page.waitForTimeout(3000);
})
