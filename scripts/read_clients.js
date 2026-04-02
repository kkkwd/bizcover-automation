// scripts/read_clients.js
const XLSX = require('xlsx');
const path = require('path');

const DEFAULT_PATH = './data/client.xlsx';

/**
 * Normalize field keys: remove spaces, lowercase, convert to camelCase
 * e.g. "First name" → "firstName", "Annual Revenue" → "annualRevenue"
 * @param {object} rawClient
 * @returns {object} normalized client fields
 */
function normalizeClient(rawClient) {
    if (!rawClient || typeof rawClient !== 'object') {
        throw new Error('Invalid client row: not an object');
    }

    const normalized = {};
    for (const [key, value] of Object.entries(rawClient)) {
        const camelKey = normalizeKey(key);
        normalized[camelKey] = String(value ?? '');
    }

    return normalized;
}

function normalizeKey(key) {
    return key
        .replace(/[^\w\s]/g, '')                     // remove all non-word characters except space
        .replace(/\s+(\w)/g, (_, g1) => g1.toUpperCase()) // convert spaces + letter to Uppercase
        .replace(/\s/g, '')                          // remove remaining spaces
        .replace(/^(\w)/, (_, g1) => g1.toLowerCase());   // ensure first char is lowercase
}

/**
 * Read clients from Excel file and return full client object list,
 * each with original fields and a `normalized` subobject
 * @param {string} filePath
 * @returns {Array<Object>}
 */
function readClients(filePath = DEFAULT_PATH) {
    try {
        const workbook = XLSX.readFile(filePath);
        const sheetName = workbook.SheetNames[0];

        if (!sheetName) throw new Error('No sheet found in Excel file.');
        const sheet = workbook.Sheets[sheetName];
        const data = XLSX.utils.sheet_to_json(sheet, { defval: '' });

        if (!data.length) throw new Error('No data rows found in Excel file.');

        const clients = data.map((client) => {
            return {
                ...client,
                normalized: normalizeClient(client),
            };
        });

        console.log(`Successfully loaded ${clients.length} client(s) from Excel.`);
        console.log(clients.map(client => client.normalized)); // Log normalized clients
        return clients;
    } catch (err) {
        console.error(`[!] Error reading Excel file: ${err.message}`);
        return [];
    }
}

module.exports = { readClients };
