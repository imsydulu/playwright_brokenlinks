import { expect, Page, test } from "@playwright/test";
import { URL } from "node:url";

async function getAllLinks(page: Page) {
    await page.goto('https://practice-automation.com/broken-links/', { waitUntil: 'domcontentloaded' });
    const links = page.getByRole('link');
    const allLinks = await links.all();
    const allHrefs = await Promise.all(
        allLinks.map((value) => value.getAttribute('href'))
    );
    // console.log(allHrefs);

    const validHrefs = allHrefs.reduce((nlinks, nlink) => {
        if (nlink && !nlink.startsWith('#')) {
            //nlinks.add(nlink);
            const originalurl = new URL(nlink, page.url()).href;
            nlinks.add(originalurl);
        }
        return nlinks;

    }, new Set<string>())

    //console.log(validHrefs);
    return validHrefs;

}

test.describe('tests for vlaid urls:', () => {
    test('Find the broken links :', async ({ page }) => {
        const validUrls = await getAllLinks(page);
        for (const url of validUrls) {
            await test.step('verify each link', async () => {
                try {
                    const resp = await page.request.get(url);
                    expect.soft(resp.ok(), { message: `${url} returned status ${resp.status()}` }).toBeTruthy();
                } catch (error) {
                    expect.soft(false, { message: `${url} is not a valid url` }).toBeTruthy();
                    console.log("Exception: ", error);
                }

            });
        }
    });
})