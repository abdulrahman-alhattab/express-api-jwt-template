const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');

// controllers
const authCtrl = require('./controllers/auth')

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes go here

// public routes
app.use('/auth',authCtrl)

// protected routes

app.listen(process.env.PORT || 3000, () => {
  console.log('The express app is ready!');
});
