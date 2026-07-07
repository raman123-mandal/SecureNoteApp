require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const routes = require('./routes/auth');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/securenoteapp')
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());  

app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

app.use('/', routes);

app.listen(process.env.PORT , () => {
  console.log('Server is running on port ' + process.env.PORT);
} );