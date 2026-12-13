# BMI Calculator with Node.js and Express

**Student Name:** Ulzhan Askar  
**Group:** SE-2514
## 1. Project Description

This project is a simple BMI (Body Mass Index) Calculator developed using Node.js and Express.js.

The application allows users to enter their weight in kilograms and height in centimeters. The server calculates their BMI and displays the result with the corresponding BMI category.

## 2. Technologies Used

- Node.js
- Express.js
- HTML5
- CSS3
- JavaScript

## 3. Project Structure

```text
BMI-Calculator/
│
├── public/
│   ├── index.html
│   └── style.css
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 4. Installation and Setup

1. Install Node.js.
2. Clone or download this repository.
3. Open the project folder in the terminal.
4. Install the required dependencies:

```bash
npm install
```

5. Start the server:

```bash
node server.js
```

6. Open your browser and visit:

```text
http://localhost:3000
```

## 5. BMI Calculation

The application uses the following formula:

**BMI = Weight (kg) / Height (m)²**

Height is converted from centimeters to meters before calculation.

## 6. BMI Categories

| BMI Value | Category |
|---|---|
| Below 18.5 | Underweight |
| 18.5 – 24.9 | Normal weight |
| 25 – 29.9 | Overweight |
| 30 or above | Obese |

## 7. Server-Side Features

- Express.js server running on port 3000.
- GET route (`/`) displays the homepage.
- POST route (`/calculate-bmi`) processes the submitted form.
- Express middleware handles form data.
- Server-side validation checks that inputs are valid positive numbers.
- BMI is calculated on the server.
- The result and BMI category are displayed to the user.

## 8. Conclusion

This project helped me understand the fundamentals of server-side programming with Node.js and Express.js. I practiced creating routes, handling form submissions, validating user input, performing calculations on the server, and displaying dynamic results.

**GitHub Repository:**  
https://github.com/ulzhanaskar85-ctrl/BMI-Calculator
## 9. Application Screenshots

### Homepage

![BMI Calculator Homepage](screenshots/homepage.png)

### BMI Calculation Result

![BMI Calculator Result](screenshots/bmi-result.png)

### Input Validation

![BMI Calculator Input Validation](screenshots/validation.png)
