# Password Strength Checker

A modern, responsive frontend web app that analyzes password strength in real time using JavaScript.  

## Project Overview

The application evaluates password strength based on 5 common security rules and updates the UI instantly while the user types.

Scoring logic:
- `+1` if length is at least 8 characters
- `+1` if at least one uppercase letter exists
- `+1` if at least one lowercase letter exists
- `+1` if at least one number exists
- `+1` if at least one special character exists

Strength levels:
- `0-2` = Weak
- `3-4` = Medium
- `5` = Strong

## Features

- Real-time password strength analysis
- Live strength text: `Weak`, `Medium`, `Strong`
- Animated progress bar with color changes:
  - Red for weak
  - Yellow/Orange for medium
  - Green for strong
- Live checklist that updates while typing:
  - Minimum 8 characters
  - Uppercase letter
  - Lowercase letter
  - Number
  - Special character
- Modern cybersecurity-inspired UI
- Responsive layout for desktop and mobile
- Clean separated files (`HTML`, `CSS`, `JS`)

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)

## Folder Structure

```text
password-strength-checker/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
```

## How to Run Locally

1. Clone or download this repository.
2. Open the `password-strength-checker` folder.
3. Double-click `index.html` (or open it with any browser).

No build tools or installations are required.

## Notes

- This is a frontend-only project.
- No backend, authentication, database, or external API is used.
