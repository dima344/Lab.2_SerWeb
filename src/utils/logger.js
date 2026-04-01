const fs = require('fs');
const path = require('path');
const { LOG_PATH } = require('../config/env');

const dir = path.dirname(LOG_PATH);

// Створюємо папку для логів, якщо її немає
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

function log(method, url, statusCode, durationMs) {
    // Формуємо об'єкт для JSON
    const entry = {
        time: new Date().toISOString(),
        method,
        url,
        statusCode,
        durationMs: `${durationMs}ms`
    };

    // Записуємо у файл (додаємо \n для нового рядка)
    fs.appendFile(LOG_PATH, JSON.stringify(entry) + '\n', (err) => {
        if (err) {
            console.error('Error writing log:', err);
        }
    });
}

module.exports = { log };