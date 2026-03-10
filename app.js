const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const mongoose = require("mongoose");

// Import Router
const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const rolesRouter = require('./routes/roles1');

const app = express();


// ================= CONNECT MONGODB =================
mongoose.connect("mongodb://127.0.0.1:27017/NNPTUD_DB")
.then(() => {
  console.log("MongoDB connected");
})
.catch(err => {
  console.log("MongoDB error:", err);
});


// ================= VIEW ENGINE =================
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');


// ================= MIDDLEWARE =================
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


// ================= ROUTES =================
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/roles1', rolesRouter);


// ================= HANDLE 404 =================
app.use(function(req, res, next) {
  next(createError(404));
});


// ================= ERROR HANDLER =================
app.use(function(err, req, res, next) {

  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});


module.exports = app;