// scripts/fill_details.js

const { splitByFirstSpace } = require('./utils.js');
const { clickProductSelection } = require('./utils.js');

/**
 * ProductSelection page to fill in the details.
 * @param {object} page - Playwright Page Object
 * @param {object} client - Client object containing details
 * @returns {Promise<void>}
 */

const fillDetails = async (page, client) => {
    try {
        console.log(`Starting to fill details for ${client.normalized.occupation}...`);

        // wait for the page to load
        await page.waitForLoadState('load');
        await page.waitForTimeout(1000);

        // Start to fill in the details
        await page.getByRole('textbox', { name: '* Employees (Total number of' }).fill(client.normalized.employees);
        await page.getByRole('textbox', { name: '* Estimated Annual Revenue (' }).fill(client.normalized.annualRevenue);

        // Fill the postcode and suburb fields
        const [postcode, _] = splitByFirstSpace(client.normalized.postcode);
        const regex = new RegExp(`^${client.normalized.postcode}$`, 'i');
        await page.getByRole('textbox', { name: '* Postcode' }).fill(postcode);
        await page.waitForTimeout(2000); // wait for suggestions to load
        await page.locator('div').filter({ hasText: regex }).locator('span').click();

        await page.getByRole('textbox', { name: '* Email address' }).fill(client.normalized.email);
        await page.getByRole('textbox', { name: '* First name' }).fill(client.normalized.firstName);
        await page.getByRole('textbox', { name: '* Last name' }).fill(client.normalized.lastName);
        await page.getByRole('textbox', { name: '* Phone number' }).fill(client.normalized.phoneNumber);

        // Select products from the list
        await clickProductSelection(page, client.normalized.productSelection);

        // Click the next button to proceed
        await Promise.all([
            page.waitForNavigation({ waitUntil: 'load' }),
            page.getByRole('button', { name: 'Next' }).click()
        ]);

    } catch (error) {
        console.error(`[!] Error in fillDetails: ${error.message}`);
        throw error;
    }
};

module.exports = { fillDetails };
