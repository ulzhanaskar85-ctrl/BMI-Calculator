const express = require('express');

const app = express();
const PORT = 3000;

// Middleware: read form data
app.use(express.urlencoded({ extended: true }));

// Serve static files such as CSS
app.use(express.static('public'));

// GET route: display the form
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// POST route: calculate BMI
app.post('/calculate-bmi', (req, res) => {

    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    // Validate user input
    if (
        req.body.weight === '' ||
        req.body.height === '' ||
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send(`
            <h2>Invalid input!</h2>
            <p>Please enter positive numbers.</p>
            <a href="/">Go back</a>
        `);
    }

    // Convert centimeters to meters
    const heightInMeters = height / 100;

    // Calculate BMI
    const bmi = weight / (heightInMeters * heightInMeters);

    // Determine category
    let category;
    let color;

    if (bmi < 18.5) {
        category = 'Underweight';
        color = '#3498db';
    } else if (bmi < 25) {
        category = 'Normal weight';
        color = '#27ae60';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = '#f39c12';
    } else {
        category = 'Obese';
        color = '#e74c3c';
    }

    // Send result to browser

res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Your BMI Result</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>

        <div class="container result-card">

            <h1>Your BMI Result</h1>

            <p class="subtitle">Here is your calculation</p>

            <div class="result-value" style="color: ${color}">
                ${bmi.toFixed(2)}
            </div>

            <div class="category" style="color: ${color}">
                ${category}
            </div>

            <p class="result-description">
                Your BMI category is ${category.toLowerCase()}.
            </p>

            <a href="/" class="back-button">
                Calculate Again
            </a>

        </div>

    </body>
    </html>
`);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
