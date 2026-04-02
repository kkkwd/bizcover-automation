const { chromium } = require('playwright');
const { readClients } = require('./scripts/read_clients');
const { fillOccupation } = require('./scripts/fill_occupation');
const { fillDetails } = require('./scripts/fill_details');
const { fillBusinessDetails } = require('./scripts/fill_business');
const { extractQuotes } = require('./scripts/extract_quotes');
const fs = require('fs');

(async () => {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    const clients = readClients('./data/client.xlsx');
    const results = [];

    for (const client of clients) {
        try {

            // First step: Open the occupation selection page and fill in the occupation field
            const { quoteId, newUrl } = await fillOccupation(page, client);
            client.quoteId = quoteId;

            // Second step: Fill in the details
            await fillDetails(page, client);

            // Third step: Fill in the business details
            await fillBusinessDetails(page, client);

            // Fourth step: Extract quotes
            //const quoteData = await extractQuotes(page, client);
            //client.quotes = quoteData;

            // Finally, save the results to a CSV file
        } catch (err) {
            console.error(`[!] Error processing client ${client.occupation}: ${err.message}`);
        }
    }

    //fs.writeFileSync('./data/quote_results.csv', JSON.stringify(results, null, 2));
    console.log('\n[!] All clients processed successfully!');

    await browser.close();
})();
