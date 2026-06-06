# 🧮 Premium Calculator

A sleek, glassmorphism-styled calculator built with vanilla HTML, CSS, and JavaScript — created as part of the **CodeAlpha Frontend Development Internship**.

---

## ✨ Features

- **All arithmetic operations** — Addition, Subtraction, Multiplication, Division
- **Glassmorphism UI** — Dark theme with frosted glass effect and purple glow
- **Real-time expression display** — Shows previous operand and operator while typing
- **Smart AC / C toggle** — Shows `AC` when display is clear, `C` after input
- **Chained calculations** — Supports continuous operations without pressing `=`
- **Percentage support** — `%` key converts current number to percentage
- **Negate toggle** — `+/−` button flips sign of current number
- **Division by zero handling** — Shows `Error` instead of crashing
- **Auto font scaling** — Display text shrinks for long numbers
- **Number formatting** — Adds commas for thousands (e.g. `1,000,000`)
- **Floating point precision** — Results rounded to 9 decimal places to avoid JS float errors

---

## ⌨️ Keyboard Support

| Key | Action |
|-----|--------|
| `0–9` | Enter digits |
| `.` | Decimal point |
| `+` `-` `*` `/` | Arithmetic operators |
| `Enter` or `=` | Calculate result |
| `Backspace` | Delete last digit |
| `Escape` | Clear all (AC) |

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5 | Semantic structure |
| CSS3 | Glassmorphism, CSS variables, Grid layout, Responsive design |
| JavaScript (ES6+) | Logic, DOM manipulation, Keyboard events |
| Google Fonts | Space Grotesk + Space Mono |

---

## 📁 File Structure

```
CodeAlpha_Calculator/
├── index.html    → Structure and button layout
├── style.css     → Glassmorphism styling, animations, responsive
├── script.js     → Calculator logic, keyboard support
└── README.md     → Project documentation
```

---

## 🚀 How to Run

1. Clone or download this repository
2. Open `index.html` in any modern browser
3. No dependencies, no build step required

```bash
git clone https://github.com/YOUR_USERNAME/CodeAlpha_Calculator.git
cd CodeAlpha_Calculator
# Open index.html in browser
```

---

## 🎨 Design Highlights

- Background: `#0a0a12` deep dark navy
- Glass card: `backdrop-filter: blur(30px)` with subtle white border
- Operators: Purple (`#6c4fee`) with glow shadow
- Equals: Purple gradient with elevated shadow
- Ambient glow orbs: Purple (top-right) + Blue (bottom-left)
- Button press: `scale(0.93)` micro-interaction on click and keyboard

---

## 📸 Preview

> Dark glassmorphism calculator with purple operator buttons, frosted display panel, and ambient background glow.

---

## 👩‍💻 Author

**Palak**
Frontend Development Intern — CodeAlpha
