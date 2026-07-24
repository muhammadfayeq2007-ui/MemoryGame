# 🧠 Memory Card Game

A responsive, interactive web-based memory card matching game built using **Vanilla JavaScript**, **HTML5**, and **CSS3**. Test your memory by flipping cards to reveal and match identical pairs!

---

## ✨ Features

* **Dynamic Card Shuffling:** Uses the Fisher-Yates shuffle algorithm to ensure a unique layout every match.
* **Fully Responsive:** Adapts automatically across desktop, tablet, and mobile screens.
* **Real-time Stats:** Keeps track of your **Moves** and **Score** (+10 for matches, -2 for mismatches).
* **Smooth UI & Effects:** Modern backdrop filters, custom card glows, and win animations.
* **Restart Feature:** Reset the game and shuffle cards instantly with a single click.

---

## 🛠️ Built With

* **HTML5:** Semantic game board structure and UI panel.
* **CSS3:** Custom grid layout, media queries, linear gradients, and CSS transitions.
* **JavaScript (ES6):** Game state management, event delegation, and DOM manipulation.

---

## 📁 Project Structure

```text
├── index.html          # Main HTML structure
├── style.css           # Styling, grid definitions, & responsiveness
├── index.js            # Game logic, shuffle algorithm, & state
└── images/             # Card icons and hidden tile cover image
    ├── tile.png
    ├── ice-cream.png
    ├── burger.png
    └── ...