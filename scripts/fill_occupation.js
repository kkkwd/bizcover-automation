// scripts/fill_occupation.js

/**
 * Open the occupation selection page and fill in the occupation field.
 * @param {object} page - Playwright Page Object
 * @param {object} client - Client object containing occupation information
 * @returns {Promise<{quoteId: string, newUrl: string}>}
 */

const fillOccupation = async (page, client) => {
    const OCCUPATION_URL = 'https://insure.bizcover.com.au/OccupationSelection?_ga=2.207252310.430914125.1742260318-747528467.1742260317&_gac=1.60234079.1742260372.Cj0KCQjwkN--BhDkARIsAD_mnIpxW7zM7zHFo7x5WJJzCwyfr7Uw-mEmrHcppZymT9-ZkKUvDc7kKCQaAu7jEALw_wcB';

    try {
        // Step 1: Open the occupation selection page
        await page.goto(OCCUPATION_URL, { waitUntil: 'load' });
        await page.waitForTimeout(1000);

        // Step 2: Fill in the occupation field
        await page.getByPlaceholder('Type Your Profession').click();
        await page.getByPlaceholder('Type Your Profession').fill(client.normalized.occupation);
        await page.waitForTimeout(800); // wait for suggestions to load

        // Step 3: Select the occupation from the suggestions
        await page.getByText(client.normalized.occupation, { exact: true }).click();

        // Step 4: Click the continue button
        await Promise.all([
            page.waitForNavigation({ waitUntil: 'load' }),
            page.getByRole('button', { name: 'Continue' }).click()
        ]);

        // Step 5: extract the quote ID from the new URL
        const newUrl = page.url();
        const quoteId = newUrl.split('/').pop();

        console.log(`Successfully directed to: ${newUrl}`);
        console.log(`Quote ID: ${quoteId}`);
        return { quoteId, newUrl };
    } catch (error) {
        console.error(`[!] Error in fillOccupation: ${error.message}`);
        throw error;
    }
};

module.exports = { fillOccupation };
