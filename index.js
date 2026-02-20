require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const whatsappRoutes = require('./src/routes/whatsappRoutes');

const app = express();

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
});

// Middleware
app.use(helmet());
app.use(limiter);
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
