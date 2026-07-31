import { test } from '@playwright/test'
import path from 'node:path';
import { buffer } from 'node:stream/consumers';

test('file upload test:', async ({ page }) => {

    await page.goto('https://compressnow.com/', { waitUntil: 'domcontentloaded' });

    //single file upload
    //await page.locator('#picture00').setInputFiles('C:/Users/Kalyani/Downloads/image.png');

    //multiple files upload
   /* await page.locator('#picture00').setInputFiles(
        [path.join('C:/Users/Kalyani/Downloads/image.png'), path.join('C:/Users/Kalyani/Downloads/download.jpg'),
        path.join('C:/Users/Kalyani/Downloads/photo.jpg')
        ]);
    */
    await page.waitForTimeout(2000);

    //remove upload files
    await page.locator('#picture00').setInputFiles([]);

    //upload from buffer

    await page.locator('#picture00').setInputFiles({
        name: 'file.jpg',
        mimeType: 'image',
        buffer: Buffer.from('this is test')
    });

    await page.waitForTimeout(2000);

})