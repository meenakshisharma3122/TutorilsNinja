

const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

function readCSVData() {

    // CSV file path relative to this utility file
    const csvPath = path.join(
        __dirname,
        '../test-data/login-data.csv'
    );

    // Read CSV file
    const csvData = fs.readFileSync(csvPath, 'utf-8');

    // Parse CSV data
    const records = parse(csvData, {
        columns: true,
        skip_empty_lines: true,
        trim: true
    });

    return records;
}

module.exports = { readCSVData };
