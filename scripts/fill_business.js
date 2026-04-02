// scripts/fill_business.js

const { formatFullAddress } = require('./utils.js');
const { selectAllInsurerClassificationsByLabel } = require('./utils.js');
const { productFieldMappings, productLabelToKey } = require('../mappings/productFields.js');
const { fillProductFields } = require('./utils');
const { resolveSelectedProducts } = require('./utils.js');
/**
 * ProductSelection page to fill in the business details.
 * @param {object} page - Playwright Page Object
 * @param {object} client - Client object containing details
 * @returns {Promise<void>}
 */

const fillBusinessDetails = async (page, client) => {
    try {
        console.log(`Starting to fill business details for ${client.normalized.occupation}...`);

        // wait for the page to load
        await page.waitForLoadState('load');
        await page.waitForTimeout(1000);

        await page.getByRole('textbox').first().fill(client.normalized.businessAddress);
        await page.waitForTimeout(3000); // wait for suggestions to load
        const fullAddress = formatFullAddress(client.normalized.businessAddress, client.normalized.postcode);
        const suggestion = page.locator('.tt-suggestion').filter({ hasText: fullAddress });
        await suggestion.first().click(); // Or .nth(0)

        // Process the business insurance choices
        await selectAllInsurerClassificationsByLabel(page, client);

        // Process each product field mapping
        // const selectedProducts = resolveSelectedProducts(client, productLabelToKey);

        // for (const productKey of selectedProducts) {
        //     const mapping = productFieldMappings[productKey];
        //     if (mapping) {
        //         await fillProductFields(page, client, productKey);
        //     } else {
        //         console.warn(`[!] No mapping found for product "${productKey}"`);
        //     }
        // }

        // debug
        await page.waitForTimeout(20000);

        // Click the next button to proceed
        // await Promise.all([
        //     page.waitForNavigation({ waitUntil: 'load' }),
        //     page.getByRole('button', { name: 'Next' }).click()
        // ]);

    } catch (error) {
        console.error(`[!] Error in fill business details: ${error.message}`);
        throw error;
    }
};

module.exports = { fillBusinessDetails };
