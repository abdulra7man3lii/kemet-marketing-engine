require('dotenv').config();
const express = require('express');
const cors = require('cors');
const whatsappRoutes = require('./src/routes/whatsappRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/whatsapp', whatsappRoutes);

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'Marketing Engine is Online' });
});

const PORT = process.env.MARKETING_ENGINE_PORT || 4001;
app.listen(PORT, () => {
    console.log(`Marketing Engine listening on port ${PORT}`);
});
