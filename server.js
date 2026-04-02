const express = require('express');
const db = require('./db');
const app = express();
app.use(express.json());

// GET all products
app.get('/api/products', async (req, res) => {
    try {
        const results = await db.query('SELECT * FROM products');
         res.json(results);   
         } catch (err) {
            res.status(500).json({ error: err.message });
         }
});

// API: add to cart
app.post('/api/cart', async (req, res) => {
    const { user_id, product_id, quantity } = req.body;

    try {
        await db.query('INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)',
            [user_id, product_id, quantity]);
            res.status(201).json({ message: "Item added to cart" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// API: Webhook Endpoint for Pay Services
app.post('/api/webhooks/payment', async (req, res) => {
    const event = req.body;
    // log the webhook to MySQL
    await db.query('INSERT INTO webhook_events (event_type, payload) VALUES (?, ?)', ['payment_success', JSON.stringify(event)]);
        console.log("✔ Webhook Received: ", event_id);
        res.status(200).send("Webhook Processed");
});

app.listen(3000, () => console.log('API running on: http://localhost:3000'));