const grid = document.getElementById("sudokuGrid");

let solveHistory =
JSON.parse(
    localStorage.getItem("solveHistory")
) || [];

let timer = 0;
let timerInterval;

/* ------------------ PUZZLES (must be defined before use) ------------------ */
/* All four puzzles are subsets of the same valid solved grid, so every
   puzzle is guaranteed solvable. "Hard" is the classic puzzle; Easy/Medium
   reveal more of the solution, Expert reveals less. */

const puzzles = {

    easy: [
        [5,3,0,6,7,0,9,0,0],
        [6,0,2,1,9,5,0,4,0],
        [0,9,8,0,4,0,0,6,0],
        [8,0,9,0,6,0,0,0,3],
        [4,0,6,8,0,3,0,0,1],
        [7,0,0,9,2,0,0,0,6],
        [0,6,0,0,3,0,2,8,0],
        [0,8,0,4,1,9,0,0,5],
        [0,0,0,0,8,0,0,7,9]
    ],

    medium: [
        [5,3,0,6,7,0,0,0,0],
        [6,0,2,1,9,5,0,0,0],
        [0,9,8,0,4,0,0,6,0],
        [8,0,0,0,6,0,0,0,3],
        [4,0,6,8,0,3,0,0,1],
        [7,0,0,0,2,0,0,0,6],
        [0,6,0,0,3,0,2,8,0],
        [0,0,0,4,1,9,0,0,5],
        [0,0,0,0,8,0,0,7,9]
    ],

    hard: [
        [5,3,0,0,7,0,0,0,0],
        [6,0,0,1,9,5,0,0,0],
        [0,9,8,0,0,0,0,6,0],
        [8,0,0,0,6,0,0,0,3],
        [4,0,0,8,0,3,0,0,1],
        [7,0,0,0,2,0,0,0,6],
        [0,6,0,0,0,0,2,8,0],
        [0,0,0,4,1,9,0,0,5],
        [0,0,0,0,8,0,0,7,9]
    ],

    expert: [
        [0,3,0,0,7,0,0,0,0],
        [6,0,0,0,9,5,0,0,0],
        [0,9,8,0,0,0,0,6,0],
        [0,0,0,0,6,0,0,0,3],
        [4,0,0,8,0,3,0,0,1],
        [7,0,0,0,2,0,0,0,0],
        [0,6,0,0,0,0,2,8,0],
        [0,0,0,4,1,9,0,0,0],
        [0,0,0,0,8,0,0,7,9]
    ]

};

const difficultyLabels = {
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
    expert: "Expert"
};

/* ------------------ CREATE GRID ------------------ */

function createGrid(){

    grid.innerHTML = "";

    for(let row=0; row<9; row++){

        for(let col=0; col<9; col++){

            const input =
            document.createElement("input");

            // text + inputmode/maxLength gives full control over what
            // can be typed (no spinners, no negative numbers, no "1e9")
            input.type = "text";
            input.inputMode = "numeric";
            input.maxLength = 1;

            input.id =
            `${row}-${col}`;

            if(
                (col + 1) % 3 === 0 &&
                col !== 8
            ){
                input.classList.add(
                    "border-right"
                );
            }

            if(
                (row + 1) % 3 === 0 &&
                row !== 8
            ){
                input.classList.add(
                    "border-bottom"
                );
            }

            // sanitize keystrokes: digits 1-9 only, one character
            input.addEventListener("input", (e) => {
                e.target.value =
                e.target.value
                .replace(/[^1-9]/g,"")
                .slice(0,1);

                updateStats();
            });

            grid.appendChild(input);
        }
    }
}

/* ------------------ LOAD SAMPLE ------------------ */

function loadSample(){

    cancelSolveAnimation();

    const level =
    document.getElementById(
        "difficulty"
    ).value;

    const puzzle =
    puzzles[level];

    clearInterval(
        timerInterval
    );

    timer = 0;

    document.getElementById(
        "timer"
    ).innerHTML =
    "00:00";

    for(let row=0; row<9; row++){

        for(let col=0; col<9; col++){

            const cell =
            document.getElementById(
                `${row}-${col}`
            );

            const value =
            puzzle[row][col];

            if(value !== 0){

                cell.value = value;
                cell.readOnly = true;
                cell.classList.add("given");
                cell.classList.remove("solved");

            }else{

                cell.value = "";
                cell.readOnly = false;
                cell.classList.remove("given");
                cell.classList.remove("solved");
            }
        }
    }

    document.getElementById(
        "status"
    ).innerHTML =
    `📥 ${difficultyLabels[level]} puzzle loaded`;

    updateStats();
}

/* ------------------ RESET ------------------ */

function resetBoard(){

    cancelSolveAnimation();

    createGrid();

    updateStats();

    document.getElementById(
        "status"
    ).innerHTML =
    "♻ Board Reset";

    clearInterval(
        timerInterval
    );

    timer = 0;

    document.getElementById(
        "timer"
    ).innerHTML =
    "00:00";
}

/* ------------------ GET BOARD ------------------ */

function getBoard(){

    let board = [];

    for(let row=0; row<9; row++){

        board[row] = [];

        for(let col=0; col<9; col++){

            let value =
            document.getElementById(
                `${row}-${col}`
            ).value;

            board[row][col] =
            value === ""
            ? 0
            : parseInt(value);
        }
    }

    return board;
}

/* ------------------ VALIDATION ------------------ */

function isValid(board,row,col,num){

    for(let x=0; x<9; x++){

        if(
            board[row][x] === num
        ){
            return false;
        }

        if(
            board[x][col] === num
        ){
            return false;
        }
    }

    let startRow =
    row - row % 3;

    let startCol =
    col - col % 3;

    for(let i=0;i<3;i++){

        for(let j=0;j<3;j++){

            if(
                board[
                    startRow+i
                ][
                    startCol+j
                ] === num
            ){
                return false;
            }
        }
    }

    return true;
}

/* ------------------ BACKTRACKING SOLVER (step-recording) ------------------ */
/* Same algorithm as a plain backtracking solver, but every assignment
   and every undo gets pushed to a list instead of just mutating the
   board silently. That list is what the animation plays back. */

let isSolving = false;
let solveAnimationId = null;

function solveWithSteps(board){

    const steps = [];

    function backtrack(){

        for(let row=0; row<9; row++){

            for(let col=0; col<9; col++){

                if(
                    board[row][col] === 0
                ){

                    for(let num=1; num<=9; num++){

                        if(
                            isValid(
                                board,
                                row,
                                col,
                                num
                            )
                        ){

                            board[row][col] = num;
                            steps.push({row, col, value:num});

                            if(backtrack()){
                                return true;
                            }

                            board[row][col] = 0;
                            steps.push({row, col, value:0});
                        }
                    }

                    return false;
                }
            }
        }

        return true;
    }

    const success = backtrack();

    return {success, steps};
}

function cancelSolveAnimation(){

    if(solveAnimationId){

        cancelAnimationFrame(
            solveAnimationId
        );

        solveAnimationId = null;
    }

    isSolving = false;
}

/* ------------------ SOLVE BUTTON ------------------ */

function solveSudoku(){

    if(isSolving) return;

    clearInterval(
        timerInterval
    );

    timer = 0;

    let board =
    getBoard();

    // remember which cells were empty before solving, so we can
    // visually distinguish solver-filled cells from given clues
    let wasEmpty = [];

    for(let row=0; row<9; row++){

        wasEmpty[row] = [];

        for(let col=0; col<9; col++){

            wasEmpty[row][col] =
            document.getElementById(
                `${row}-${col}`
            ).value === "";
        }
    }

    document.getElementById(
        "status"
    ).innerHTML =
    "🧠 Thinking...";

    setTimeout(()=>{

        const {success, steps} =
        solveWithSteps(board);

        animateSolveSteps(
            steps,
            success,
            wasEmpty
        );

    },400);
}

/* ------------------ STEP-BY-STEP ANIMATION ------------------ */
/* Plays the recorded steps back onto the grid. Batches more steps
   into each animation frame on harder puzzles, so the total time
   stays roughly constant (~3s) whether the solver took 100 steps
   or 40,000. */

function animateSolveSteps(steps, success, wasEmpty){

    isSolving = true;

    const total = steps.length;

    if(total === 0){
        finishSolve(success, wasEmpty);
        return;
    }

    const targetFrames = 150;

    const chunkSize =
    Math.max(
        1,
        Math.ceil(total / targetFrames)
    );

    let i = 0;

    function frame(){

        const end =
        Math.min(i + chunkSize, total);

        for(; i < end; i++){

            const step = steps[i];

            document.getElementById(
                `${step.row}-${step.col}`
            ).value =
            step.value === 0
            ? ""
            : step.value;
        }

        document.getElementById(
            "status"
        ).innerHTML =
        `⚡ Solving... ${i}/${total}`;

        if(i < total){

            solveAnimationId =
            requestAnimationFrame(frame);

        }else{

            finishSolve(success, wasEmpty);
        }
    }

    solveAnimationId =
    requestAnimationFrame(frame);
}

function finishSolve(success, wasEmpty){

    isSolving = false;
    solveAnimationId = null;

    if(success){

        for(let row=0; row<9; row++){

            for(let col=0; col<9; col++){

                if(wasEmpty[row][col]){

                    document.getElementById(
                        `${row}-${col}`
                    ).classList.add("solved");
                }
            }
        }

        document.getElementById(
            "status"
        ).innerHTML =
        "🤖 Auto Solver completed puzzle";

        solveHistory.unshift(
            `🤖 Auto Solver - ${timer}s`
        );

        if(
            solveHistory.length > 5
        ){
            solveHistory.pop();
        }

        localStorage.setItem(
            "solveHistory",
            JSON.stringify(
                solveHistory
            )
        );

        renderHistory();

    }else{

        document.getElementById(
            "status"
        ).innerHTML =
        "❌ Invalid Puzzle";
    }

    updateStats();
}
/* ------------------ STATS ------------------ */

function updateStats(){

    let empty = 0;

    for(let row=0; row<9; row++){

        for(let col=0; col<9; col++){

            let value =
            document.getElementById(
                `${row}-${col}`
            ).value;

            if(value === ""){
                empty++;
            }
        }
    }

    let filled = 81 - empty;

    let level =
    document.getElementById(
        "difficulty"
    ).value;

    document.getElementById(
        "emptyCells"
    ).innerHTML = empty;

    document.getElementById(
        "filledCells"
    ).innerHTML = filled;

    // reflect the puzzle that's actually loaded/selected,
    // rather than guessing difficulty from the empty-cell count
    document.getElementById(
        "difficultyText"
    ).innerHTML = difficultyLabels[level];
}

/* ------------------ TIMER CONTROL ------------------ */

function stopTimer(){

    clearInterval(timerInterval);

    document.getElementById(
        "status"
    ).innerHTML =
    "⏸ Timer Stopped";
}

/* ------------------ THEME ------------------ */

document
.getElementById(
    "themeToggle"
)
.addEventListener(
    "click",
    ()=>{

        document.body
        .classList.toggle(
            "light-mode"
        );

        const btn =
        document.getElementById(
            "themeToggle"
        );

        btn.innerHTML =
        document.body
        .classList.contains(
            "light-mode"
        )
        ? "☀"
        : "🌙";
    }
);

/* keep the "Difficulty" stat in sync even before a puzzle is loaded */
document
.getElementById("difficulty")
.addEventListener("change", updateStats);

function startManualPlay(){

    timer = 0;

    clearInterval(
        timerInterval
    );

    timerInterval =
    setInterval(() => {

        timer++;

        let minutes =
        Math.floor(
            timer/60
        );

        let seconds =
        timer%60;

        document.getElementById(
            "timer"
        ).innerHTML =

        String(minutes)
        .padStart(2,"0")

        + ":" +

        String(seconds)
        .padStart(2,"0");

    },1000);

    document.getElementById(
        "status"
    ).innerHTML =

    "🎮 Manual Mode Started";
}
function finishManualGame(){

    const name =
    document.getElementById(
        "playerName"
    ).value || "Player";

    clearInterval(
        timerInterval
    );

    const timeTaken =
    document.getElementById(
        "timer"
    ).innerHTML;

    document.getElementById(
        "status"
    ).innerHTML =
    `🏆 ${name} solved Sudoku in ${timeTaken}`;

    solveHistory.unshift(
        `🏆 ${name} - ${timeTaken}`
    );

    if(
        solveHistory.length > 5
    ){
        solveHistory.pop();
    }

    localStorage.setItem(
        "solveHistory",
        JSON.stringify(
            solveHistory
        )
    );

    renderHistory();
}

function renderHistory(){

    let html = "";

    if(solveHistory.length === 0){

        html = "<li>No records yet</li>";

    }else{

        solveHistory.forEach(item => {

            html +=
            `<li>${item}</li>`;

        });
    }

    document.getElementById(
        "solveHistory"
    ).innerHTML =
    html;
}

/* ------------------ INIT ------------------ */

createGrid();
updateStats();
renderHistory();