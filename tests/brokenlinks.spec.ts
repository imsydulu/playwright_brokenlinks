import { Page, test } from '@playwright/test'

async function findAllLinksFromPage(page: Page) {
    await page.goto('https://practice-automation.com/broken-links/', { waitUntil: 'domcontentloaded' });

    const links = page.getByRole('link');
    const allLinks = await links.all();
    //console.log(allLinks);

    const allHrefs = await Promise.all(
        allLinks.map((values) => values.getAttribute('href'))
    );

    let validUrls = new Set<string>();
    for (const href of allHrefs) {
        if (href && !href.startsWith('#')) {
            validUrls.add(href);
        }
    }

    return validUrls;
}

//https://practice-automation.com/broken-links/

test('Broken links test', async ({ page }) => {

    const allUrls = await findAllLinksFromPage(page);

    console.log(allUrls);

    for (const url of allUrls) {
        const response = await page.request.get(url);
        if (response.ok()) {
            console.log(`${url} :  is not a broken URL`);
        } else {
            console.log(`${url} : is a broken URL`);
        }

    }


})