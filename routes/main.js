
// -------------------------------------------------------
// routes/main.js - Route definitions and application data
// -------------------------------------------------------

// Create a new router
const express = require("express");
const router = express.Router();

// Core shop data passed to EJS templates
var shopData = {
  shopName: "Drinks R Us",
  productCategories: ["Beer", "Wine", "Soft Drinks", "Hot Drinks"],
  shops: [
    { location: "Main Campus", manager: "Alex Carter", address: "Student Union, Goldsmiths University, London SE14" },
    { location: "South Halls", manager: "Jamie Patel", address: "12 Dormitory Lane, SE15" },
    { location: "City Centre", manager: "Maya Lopez", address: "89 King's Road, London SE10" }
  ]
};

// ---------- Page routes ----------

// Home page
router.get("/", function(req, res){
    res.render("index.ejs", shopData)
});

// About page
router.get("/about", (req, res) => {
    res.render("about.ejs", shopData)
});

// Search page (GET)
router.get("/search", (req, res) => {
    res.render("search.ejs", shopData)
});

// Search results (form via GET)
router.get("/search_result", function (req, res) {
    res.send("You searched for " + req.query.search_text + " in " + req.query.category);
});

// Register page (form via POST)
router.get("/register", (req, res) => {
    res.render("register.ejs", shopData);
});

// Handle register form submission
router.post("/registered", (req, res) => {
    const first = req.body.first;
    const last = req.body.last;
    const email = req.body.email;

    // Simple email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        // If email is invalid, show an error message
        res.send("Invalid email address. Please go back and enter a valid email (e.g. name@example.com).");
        return;
    }

    // If email is valid, show confirmation
    res.send(
        "Hello " + first + " " + last +
        ", you are now registered! We will send an email to you at " + email + "."
    );
});

// ----- Survey Page -----

// Survey form (GET)
router.get("/survey", (req, res) => {
    res.render("survey.ejs", shopData);
});

// Handle submitted survey
router.post("/survey_submitted", (req, res) => {
    const { first, last, email, age, category, student } = req.body;

    // Convert checkbox value
    const isStudent = student ? "Yes" : "No";

    res.render("survey_result.ejs", {
        shopName: shopData.shopName,
        first,
        last,
        email,
        age,
        category,
        isStudent
    });
});

// Export the router object so index.js can access it
module.exports = router;