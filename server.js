/* eslint-disable @typescript-eslint/no-require-imports */
const express = require('express');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev, dir: '.' });
const handle = app.getRequestHandler();
const PORT = process.env.PORT || 3002;

app.prepare()
    .then(() => {
        const server = express();

        server.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
        server.use((req, res) => handle(req, res));

        server.listen(PORT, '0.0.0.0', (err) => {
            if (err) throw err;
            console.log(`✅ Ready on http://0.0.0.0:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Failed to start server', err);
        process.exit(1);
    });

process.on('unhandledRejection', (err) => {
    console.error('⨯ unhandledRejection:', err);
});
