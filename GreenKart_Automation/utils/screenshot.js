const path = require('path');
const fs = require('fs');

async function captureFailureScreenshot(page, testInfo) {
    if (testInfo.status !== testInfo.expectedStatus) {
        const screenshotsDir = path.join(__dirname, '..', 'screenshots');
        if (!fs.existsSync(screenshotsDir)) {
            fs.mkdirSync(screenshotsDir, { recursive: true });
        }

        const sanitizedTitle = testInfo.title.replace(/[^a-zA-Z0-9]/g, '_');
        const filePath = path.join(screenshotsDir, `${sanitizedTitle}_${Date.now()}.png`);

        await page.screenshot({ path: filePath, fullPage: true });
        await testInfo.attach('Failure Screenshot', {
            path: filePath,
            contentType: 'image/png'
        });
    }
}

module.exports = { captureFailureScreenshot };
