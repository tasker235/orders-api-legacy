const express = require('express');
const bcrypt = require('bcrypt');

const app = express();
const port = process.env.PORT || 8080;

const orders = [
    { id: 1, item: 'Widget', qty: 3 },
    { id: 2, item: 'Gadget', qty: 1 },
];

app.get('/health', (req, res) => res.status(200).send('OK'));

app.get('/orders', (req, res) => res.json(orders));

app.get('/hash', async (req, res) => {
    const hash = await bcrypt.hash('demo-password', 10);
    res.json({ hash });
});

app.listen(port, () => console.log(`Listening on ${port}`));