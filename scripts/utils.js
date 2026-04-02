// scripts/utils.js
function splitByFirstSpace(str) {
    const index = str.indexOf(' ');
    if (index === -1) return [str, '']; // no space found
    const firstPart = str.slice(0, index);
    const secondPart = str.slice(index + 1).toUpperCase()
    return [firstPart, secondPart]; // split into two parts
}

async function clickProductSelection(page, productListString) {
    const products = productListString.split(',').map(p => p.trim());

    for (const product of products) {
        try {
            // Create a locator that loosely matches the product name
            const regex = new RegExp(`^${product}`, 'i');
            const locator = page.getByRole('link', { name: regex });

            // Check if the product is already selected
            const isSelected = await locator.evaluate(el =>
                el.classList.contains('product-selection-group__product-tile--selected')
            );

            if (!isSelected) {
                await locator.click();
                console.log(`Selected product: ${product}`);
            } else {
                console.log(`Product already selected: ${product}`);
            }

        } catch (err) {
            console.warn(`[!] Product "${product}" not found or clickable`);
        }
    }
}

/**
 * Combine business address and postcode into full address string.
 * Format: '3 NERINGAH AVE S, WAHROONGA, NSW-2076'
 * @param {string} address - Business address
 * @param {string} postcodeField - Postcode field like '2076 - Wahroonga, NSW'
 * @returns {string} Full formatted address string
 */
function formatFullAddress(address, postcodeField) {
    const [postcode, suburbStateRaw] = postcodeField.split(' - ');
    const [suburb, state] = suburbStateRaw.split(',').map(s => s.trim().toUpperCase());
    return `${address.trim()}, ${suburb}, ${state}-${postcode}`;
}


/**
 * Dynamically select insurer classification by finding header then locating nearest <select>
 * @param {import('playwright').Page} page
 * @param {object} client
 */
async function selectAllInsurerClassificationsByLabel(page, client) {
    const mapping = {
        'QBE': client.normalized.insurer1ClassificationQBE,
        'AIG': client.normalized.insurer2AIG,
        'RELYON': client.normalized.insurer3RelyOn,
        'CHUBB': client.normalized.chubb,
    };

    for (const [insurerName, value] of Object.entries(mapping)) {
        if (!value) continue;

        // Find the h5 heading and the following select
        const heading = page.getByText(insurerName, { exact: true });
        const select = heading.locator('xpath=following::select[1]');

        await selectDropdownByTextFromLocator(select, value);
    }
}

async function selectDropdownByTextFromLocator(selectLocator, expectedText) {
    const normalizedTarget = normalizeText(expectedText);
    const options = await selectLocator.locator('option').all();

    for (const option of options) {
        const optionText = (await option.textContent())?.trim();
        const normalizedOptionText = normalizeText(optionText);

        // Fuzzy match: either exact or startsWith or contains
        if (
            normalizedOptionText === normalizedTarget ||
            normalizedOptionText.startsWith(normalizedTarget) ||
            normalizedOptionText.includes(normalizedTarget)
        ) {
            const value = await option.getAttribute('value');
            await selectLocator.selectOption(value);
            console.log(`✅ Matched and selected: ${optionText}`);
            return;
        }
    }

    console.warn(`⚠️ No close match found for: ${expectedText}`);
}

function normalizeText(text) {
    return text
        .normalize("NFD")                   // Handle accents, e.g., Café ➜ Cafe
        .replace(/[\u0300-\u036f]/g, '')    // Remove diacritics
        .replace(/\s+/g, ' ')               // Normalize multiple spaces
        .trim()
        .toLowerCase();
}

async function fillProductFields(page, client, productKey) {
    const product = productFieldMappings[productKey];
    if (!product) {
        console.warn(`⚠️ No field mappings for product: ${productKey}`);
        return;
    }

    const { selectFields = {}, yesNoFields = {} } = product;

    for (const [question, fieldName] of Object.entries(selectFields)) {
        const value = client.normalized[fieldName];
        if (value) {
            await fillSelectFieldByQuestionText(page, question, value);
        }
    }

    for (const [question, fieldName] of Object.entries(yesNoFields)) {
        const value = client.normalized[fieldName];
        if (value) {
            await fillYesNoByQuestionText(page, question, value);
        }
    }
}

/**
 * Match question text, find next Yes/No button group, and click appropriate option.
 * @param {Page} page
 * @param {string} questionText
 * @param {'Yes' | 'No'} answer
 */
async function fillYesNoByQuestionText(page, questionText, answer) {
    const question = page.getByText(questionText, { exact: false });
    const buttonGroup = question.locator('xpath=following::div[contains(@class, "btn-group")][1]');
    await buttonGroup.getByText(answer, { exact: true }).click();
    console.log(`✅ Clicked "${answer}" for question "${questionText}"`);
}

/**
* Match question text, find the <select> immediately after, and select the given value.
* @param {Page} page
* @param {string} questionText
* @param {string} value - visible text or exact match option
*/
async function fillSelectFieldByQuestionText(page, questionText, value) {
    const question = page.getByText(questionText, { exact: false });
    const select = question.locator('xpath=following::select[1]');

    const options = await select.locator('option').all();
    for (const option of options) {
        const text = (await option.textContent())?.trim();
        const optValue = await option.getAttribute('value');
        if (text?.includes(value) || text?.startsWith(value)) {
            await select.selectOption(optValue);
            console.log(`✅ Selected "${value}" for question "${questionText}"`);
            return;
        }
    }

    console.warn(`❌ No matching option "${value}" for question "${questionText}"`);
}

function resolveSelectedProducts(client, labelMap) {
    return (client.normalized?.productSelection || '')
        .split(',')
        .map(p => p.trim())
        .map(label => labelMap[label])
        .filter(Boolean);
}

module.exports = {
    splitByFirstSpace,
    clickProductSelection,
    formatFullAddress,
    selectAllInsurerClassificationsByLabel,
    fillProductFields,
    resolveSelectedProducts
};
