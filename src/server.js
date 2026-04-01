const http = require('http');
const fs = require('fs');
const path = require('path');

// Імпорт конфігів та утиліт
const { PORT, PUBLIC_DIR } = require('./config/env');
const { getContentType } = require('./utils/contentType');
const { log } = require('./utils/logger');

const server = http.createServer((req, res) => {
    // Фіксуємо час початку запиту (Самостійна робота)
    const start = Date.now();

    // Слухаємо подію завершення відповіді для логування
    res.on('finish', () => {
        const durationMs = Date.now() - start;
        log(req.method, req.url, res.statusCode, durationMs);
        console.log(`[${req.method}] ${req.url} ${res.statusCode} - ${durationMs}ms`);
    });

    // Маршрутизація
    let filePath;
    if (req.url === '/') {
        filePath = path.join(PUBLIC_DIR, 'index.html');
    } else if (req.url === '/about') {
        filePath = path.join(PUBLIC_DIR, 'about.html');
    } else {
        // Спроба віддати інший файл (css, js, картинки)
        filePath = path.join(PUBLIC_DIR, req.url);
    }

    // Читання та віддача файлу
    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end('<h2>404 Not Found</h2><p>File does not exist.</p>');
            return;
        }

        res.statusCode = 200;
        res.setHeader('Content-Type', getContentType(filePath));
        res.end(content);
    });
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});