// -----------------------------------
// index.js - Main server entry point
// -----------------------------------

// Setup express and ejs dependencies
var express = require('express');
var ejs = require('ejs');

// Create the express application object
const app = express();
const port = 8000;

// Tell Express that we want to use EJS as the templating engine
app.set('view engine', 'ejs');

// Serve static files (like CSS) from "public"
app.use(express.static('public'));

// Set up the body parser middleware (for POST requests)
app.use(express.urlencoded({ extended: true}));

// Import and mount main route handlers
const mainRoutes = require("./routes/main");
app.use('/', mainRoutes);

// Start the web app listening
app.listen(port, () => console.log(`Example app listening on port ${port}!`));