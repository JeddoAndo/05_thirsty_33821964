# Thirsty Student Shop - Drinks R Us
**Dynamic Web Applications - Lab 5**

A Node.js Express web application that showcases a fictional student drinks shop.
It demonstrates the use of **EJS templating**, **Express routing**, and **HTML form handling (GET and POST)** to render dynamic web pages.

---

## Overview
This project, **Thirsty Student Shop**, advertises a drinks business aimed at a university demographic.
It inludes multiple dynamically rendered pages with data-driven content and form interactions.

Users can:
- Browse products and locations
- Search for items
- Register with their details
- Complete a short customer survey

The app's desgn is lightweight, modern, and student-friendly - styled using an external CSS stylesheet.

---

## Features

| Functionality | Description |
|----------------|-------------|
| **Dynamic Templating (EJS)** | Shop name, product categories, and locations are generated dynamically. |
| **Search Form (GET)** | Allows users to search by product name and category. |
| **Register Form (POST)** | Captures user details including email with basic validation. |
| **Survey Form (POST)** | Collects customer demographic and preference data, then displays results neatly. |
| **Reusable Data Model** | Central `shopData` object provides shop name, categories, and locations to all pages. |
| **Consistent Styling** | Modern look designed for a student audience via `public/styles.css`. |

---

## Project Structure

05_thirsty_33821964/
│
├── index.js # Main server file (Express setup)
├── routes/
│ └── main.js # Route definitions and application data
│
├── views/ # EJS templates
│ ├── index.ejs
│ ├── about.ejs
│ ├── search.ejs
│ ├── register.ejs
│ ├── survey.ejs
│ └── survey_result.ejs
│
├── public/
│ └── styles.css # External stylesheet
│
└── links.txt # VM deployment link for marking

---

## Technologies Used

- **Node.js** - Server-side runtime
- **Express.js** - Web framework for routing and middleware
- **EJS (Embedded Javascript)** - Templating engine
- **HTML / CSS** - Front-end structure and styling
- **GitHub + VM Deployment** - Version control and hosting for assessment

---

## Routes Summary

| Route | HTTP Method | EJS Template/Response | Purpose/Description |
| ----- | ----------- | --------------------- | ------------------- |
| **/** | GET | index.js | Displays the home page wth the dynamic shop name and product catgories |
| **/about** | GET | about.ejs | Shows information about the shop and dynamically lists all shop locations |
| **/search** | GET | search.ejs | Displays a search form allowing users to enter a term and category |
| **/search_result** | GET | res.send() output | Shows the search result based on form data sent via query string |
| **/register** | GET | register.ejs | Displays the registration form for new users |
| **/registered** | POST | res.send() output | Processes registration form data, validates email, and shows confirmation.
| **/survey** | GET | survey.ejs | Displays the customer survey form asking for details and drink preferences |
| **/survey_submitted** | POST | survey_result.ejs | Shows submitted survey results neatly formatted for the user. |
