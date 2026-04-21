const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config({ override: true });
const app = express();
app.use(cors());
app.use(express.json());

if (!process.env.MONGO_URI) {
	console.error('Missing MONGO_URI. Add MONGO_URI=... to your backend/.env file.');
	process.exit(1);
}

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));
const itemRoutes = require('./routes/items');
app.use('/api/items', itemRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));