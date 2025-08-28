    const { ok } = require('assert');
const http = require('http');

    const server = http.createServer((req, res) => {
        res.writeHead(http.ok, { 'Content-Type': 'text/plain' });
        res.end('Hello World!\n');
    });

    const PORT = 8080;
    server.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}/`);
    });