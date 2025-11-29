require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const authRoutes = require('./src/routes/auth');
const formRoutes = require('./src/routes/forms');
const responseRoutes = require('./src/routes/responses');
const webhookRoutes = require('./src/routes/webhooks');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || '*' }));
app.use(bodyParser.json({ limit: '5mb' }));

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/airtable_forms_dev';
mongoose.connect(MONGODB_URI, { useNewUrlParser:true, useUnifiedTopology:true })
  .then(()=>console.log('MongoDB connected'))
  .catch(err=>console.error('MongoDB connection error', err));

app.use('/auth', authRoutes);
app.use('/api/forms', formRoutes);
app.use('/api/responses', responseRoutes);
app.use('/webhooks/airtable', webhookRoutes);

const port = process.env.PORT || 4000;
app.listen(port, ()=>console.log(`Server listening on ${port}`));
