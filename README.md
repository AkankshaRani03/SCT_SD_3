# 🧩 Sudoku Intelligence Solver

An interactive web-based Sudoku puzzle game with intelligent auto-solving capabilities, manual play mode, and progress tracking.

## 📋 Overview

**Sudoku Intelligence Solver** is a feature-rich Sudoku application that allows users to:
- Solve Sudoku puzzles manually or automatically
- Choose from four difficulty levels (Easy, Medium, Hard, Expert)
- Track solving times and game history
- Toggle between dark and light themes
- Visualize the solving process in real-time

## ✨ Features

### 🎮 Game Modes
- **Manual Play**: Solve puzzles at your own pace with a built-in timer
- **Auto Solve**: Watch the intelligent backtracking algorithm solve any puzzle in real-time with animated steps
- **Load Sample**: Choose from 4 pre-configured puzzles of varying difficulties

### 🎯 Difficulty Levels
- **Easy (🟢)**: 40+ given numbers - Perfect for beginners
- **Medium (🟡)**: ~35 given numbers - For casual players
- **Hard (🔴)**: ~30 given numbers - Classic Sudoku challenge
- **Expert (⚫)**: ~25 given numbers - For Sudoku enthusiasts

### 📊 Statistics & Tracking
- Real-time display of filled/empty cells
- Solve history (tracks last 5 games)
- Game timer for manual play
- Player name recording for multiplayer tracking
- Persistent storage using browser localStorage

### 🎨 User Experience
- **Dark/Light Theme Toggle**: Switch between dark and light modes with a single click
- **Beautiful Gradient UI**: Modern design with radial gradients and smooth animations
- **Real-time Solver Animation**: Animated visualization of the solving process (~3 seconds)
- **Status Messages**: Clear feedback for all user actions

## 🛠️ Technical Details

### Technology Stack
- **HTML5**: Semantic markup for the game interface
- **CSS3**: Advanced styling with gradients, grid layouts, and responsive design
- **Vanilla JavaScript**: No frameworks - pure algorithmic problem-solving

### Algorithm
The solver uses **Backtracking with Constraint Checking**:
1. Scans the board for empty cells
2. For each empty cell, tries numbers 1-9
3. Validates each number against Sudoku rules:
   - No duplicates in row
   - No duplicates in column
   - No duplicates in 3x3 box
4. Records every assignment step for animation
5. Undoes invalid assignments and backtracks

**Performance Optimization**: Step batching during animation ensures smooth rendering regardless of puzzle complexity (~150 frames for ~3 second solve time).

### Data Structure
- **Board**: 9x9 2D array (0 = empty, 1-9 = filled)
- **Solve History**: Array stored in localStorage, limited to last 5 entries
- **Step Recording**: Array of `{row, col, value}` objects for animation playback

### Key Functions

| Function              | Purpose                                         |
|-----------------------|-------------------------------------------------|
| `createGrid()`        | Generates 9x9 input grid with Sudoku styling    |
| `loadSample()`        | Populates grid with selected difficulty puzzle  |
| `isValid()`           | Validates number placement against Sudoku rules |
| `solveWithSteps()`    | Backtracking solver that records every step     |
| `animateSolveSteps()` | Plays back solve steps with smooth animation    |
| `startManualPlay()` | Starts timer for manual gameplay                  |
| `finishManualGame()` | Records player performance to history            |
| `updateStats()` | Updates UI statistics in real-time                    |

## 📁 Project Structure

```
SCT_SD_3/
├── index.html          # Main HTML structure
├── style.css           # All styling and theming
├── script.js           # Game logic and algorithms
├── README.md           # This file
└── assests/            # Project screenshots and images
    ├── Screenshot 2026-06-23 190021.png (Dark theme main interface)
    ├── Screenshot 2026-06-23 190547.png (Light theme toggle demo)
    ├── Screenshot 2026-06-23 190818.png (Easy puzzle loaded)
    ├── Screenshot 2026-06-23 190831.png (Medium difficulty puzzle)
    ├── Screenshot 2026-06-23 190839.png (Hard difficulty puzzle)
    ├── Screenshot 2026-06-23 190852.png (Expert difficulty puzzle)
    └── Screenshot 2026-06-23 190921.png (Solver in action - animated solving)
```

## 📸 Screenshots & Descriptions

### 1. **Dark Theme Main Interface** (Screenshot 2026-06-23 190021.png)
Shows the initial application interface with the dark theme active. Features the beautifully designed header with gradient text "🧩 Sudoku Intelligence Solver", the Sudoku grid on the left with input cells, and the control panel on the right with buttons and difficulty selector. The dark gradient background with purple, cyan, and pink accents creates an attractive modern aesthetic.

### 2. **Light Theme Toggle Demo** (Screenshot 2026-06-23 190547.png)
Demonstrates the theme toggle functionality by displaying the application in light mode. The same interface now features a bright, clean background making it suitable for daytime use. The theme toggle button (☀️) is visible in the header, showing users can easily switch between dark and light modes.

### 3. **Easy Difficulty Puzzle** (Screenshot 2026-06-23 190818.png)
Displays an Easy (🟢) difficulty Sudoku puzzle loaded on the board with 40+ given numbers. The board shows filled cells (given clues) in read-only format and empty cells ready for user input. The statistics panel shows the number of empty and filled cells, and the difficulty level selected.

### 4. **Medium Difficulty Puzzle** (Screenshot 2026-06-23 190831.png)
Shows a Medium (🟡) difficulty puzzle with approximately 35 given numbers. Compared to the Easy puzzle, there are noticeably more empty cells requiring the player to use more strategic thinking. This difficulty level is suitable for casual players who want a balanced challenge.

### 5. **Hard Difficulty Puzzle** (Screenshot 2026-06-23 190839.png)
Displays a Hard (🔴) difficulty puzzle with around 30 given numbers. This is the classic Sudoku puzzle difficulty that requires significant logical deduction. The increased number of empty cells makes it more challenging and engaging for experienced players.

### 6. **Expert Difficulty Puzzle** (Screenshot 2026-06-23 190852.png)
Shows the Expert (⚫) difficulty puzzle with only ~25 given numbers. This is the most challenging difficulty level in the application, designed for Sudoku enthusiasts. Solving this requires advanced techniques and careful analysis. The sparse initial clues demonstrate the puzzle's complexity.

### 7. **Solver in Action - Animated Solving** (Screenshot 2026-06-23 190921.png)
Captures the automatic solver in action, showing the animation progress as the backtracking algorithm fills cells in real-time. The status bar displays "⚡ Solving... X/Y" showing the number of steps completed out of the total steps needed. This demonstrates the smooth, step-by-step visualization of the solving process that takes approximately 3 seconds total.

## 🚀 How to Use

### Getting Started
1. Open `index.html` in any modern web browser
2. The grid initializes with an empty 9x9 board

### Manual Play
1. Enter your name in the "Enter Your Name" field
2. Select a difficulty level
3. Click **Load Sample** to load a puzzle
4. Click **Play Yourself** to start the timer
5. Click cells and enter numbers 1-9
6. Click **Finished Puzzle** when done

### Auto Solve
1. Select a difficulty level
2. Click **Load Sample**
3. Click **Auto Solve** to watch the algorithm solve it
4. The puzzle will be solved with animated step-by-step visualization

### Other Controls
- **Stop Timer**: Pauses the current timer
- **Reset Board**: Clears all cells and resets statistics
- **🌙 Theme Toggle**: Switches between dark and light themes

## 📱 Browser Compatibility

Works on all modern browsers supporting:
- ES6+ JavaScript
- CSS Grid & Flexbox
- HTML5 Input Elements
- localStorage API

### Tested On:
- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 💾 Data Persistence

The application uses **localStorage** to persist:
- **Solve History**: Last 5 game records (auto/manual)
- **Persistence**: Data survives browser sessions and page reloads
- **Capacity**: HTML5 localStorage (~5-10MB per domain)

## 🎓 Educational Value

This project demonstrates:
- **Algorithm Design**: Backtracking and constraint satisfaction
- **DOM Manipulation**: Real-time UI updates without frameworks
- **Event Handling**: Keyboard input validation and user interactions
- **Animation**: RequestAnimationFrame for smooth rendering
- **Performance Optimization**: Batch processing for complex algorithms
- **State Management**: Efficient board representation and history tracking

## 🔒 Input Validation

- Only digits 1-9 are accepted in cells
- Given numbers (initial clues) are read-only
- Invalid puzzles trigger an error message
- All Sudoku rules are enforced programmatically

## 🎯 Future Enhancements

Potential improvements:
- Hint system for manual players
- Difficulty rating algorithm
- Multiplayer online support
- Mobile-optimized touch interface
- Custom puzzle import/export
- Statistics dashboard (win rate, avg time)
- Undo/Redo functionality


## 👩‍💻 Author

**R. Akanksha Rani**

Software Development Intern – SkillCraft Technology

---

