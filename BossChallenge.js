/*
CSET 105 Weekly Assignment 1
Author: Michael Brenneman

~~~~ TODO: ~~~~~

implement level 3

*/

/////////////////////////
////// Initialize ///////
/////////////////////////

const prompt = require("prompt-sync")();

const modes = {MAXSCORE: 1, THREEOUT: 2};
const operators = {ADD: 1, SUBTRACT: 2, MULTIPLY: 3, DIVIDE: 4, MODULUS: 5};
const levels = {EASY: 1, MEDIUM: 2, HARD: 3};

let gameMode = 0;
let difficulty = 0;
let lives = 3; // how many lives are left
let questionNumber = 0; // how many questions have been completed
let score = 0; // player's score


/////////////////////////
////// Start Menu ///////
/////////////////////////

console.log("Welcome to the Boss Challenge Math Game! 😈");
console.log("You can select from two game modes.");
console.log("Max Score Mode: You will be given 20 math questions. Try to get the best score!");
console.log("Three Out Mode: You get three lives. Keep going until you lose three lives.");

while(true)
{
    console.log("\nEnter 1 for Max Score Mode. | Enter 2 for Three Out Mode.");
    gameMode = Number(prompt("--> "));
    if(gameMode !== modes.MAXSCORE && gameMode !== modes.THREEOUT)
    {
        console.log("Invalid Entry!");
    }
    else
    {
        break;
    }
}

console.log(`\n\nYou have chosen ${(gameMode === modes.MAXSCORE) ? "Max Score Mode" : "Three Out Mode"}!`);

while(true)
{
    console.log("\nEnter 1 for EASY | Enter 2 for MEDIUM | Enter 3 for HARD");
    difficulty = Number(prompt("--> "));
    if(difficulty !== levels.EASY && difficulty !== levels.MEDIUM && difficulty !== levels.HARD)
    {
        console.log("Invalid Entry!");
    }
    else
    {
        break;
    }
}


console.log(`\n\nYou have chosen ${(difficulty === levels.EASY) ? "Easy" : `${(difficulty === levels.MEDIUM) ? "Medium" : "Hard"}`}!`);
//idk how I feel about nested template literals 🤔

console.log("\nLet's begin the game!\n\n");



////////////////////////
////// Main Loop ///////
////////////////////////

while(true)
{
    questionNumber += 1;
    result = question(questionNumber, gameMode, difficulty);

    if(gameMode === modes.THREEOUT && score >= scoring(score, result, gameMode, lives, false)) //if score did not increase
    {
        lives -= 1;
    }

    score = scoring(score, result, gameMode, lives);

    if(endGame(gameMode, questionNumber, lives))
    {
        console.log("\n");
        console.log("Game Over!");
        if(gameMode === modes.MAXSCORE)
        {
            console.log("You have completed 20 questions.");
        }
        else
        {
            console.log("You have 0 lives left.");
        }
        console.log(`Your final score: ${score}`);
        break; //exits the game if endgame conditions are met
    }
}

////////////////////////
////// Functions ///////
////////////////////////

function question(numQuestions, mode, diff)
{
    // ask the question here, return true if answer is correct, false if answer is wrong
    // returns the user input as a string if answer is not a number, such as skip or an invalid input

    let operator = 0;
    if (diff === levels.EASY)
    {
        operator =Math.ceil(Math.random()*2); // random either 1 or 2 representing operator type
    }
    else
    {
        operator = Math.ceil(Math.random()*5); // random number between 1 and 5 representing operator type
    }
    
    let numA = 0;
    let numB = 0;

    if(diff === levels.EASY)
    {
        numA = Math.ceil(Math.random()*9); // random number between 1 and 9
        numB = Math.ceil(Math.random()*9); // random number between 1 and 9
    }
    else if(diff === levels.MEDIUM)
    {
        if(operator === operators.ADD || operator === operators.SUBTRACT)
        {
            numA = Math.ceil(Math.random()*99); // random number between 1 and 99
            numB = Math.ceil(Math.random()*99); // random number between 1 and 99
        }
        else
        {
            numA = Math.ceil(Math.random()*9); // random number between 1 and 9
            numB = Math.ceil(Math.random()*9); // random number between 1 and 9
        }
    }
    else if(diff === levels.HARD)
    {
        if(operator === operators.ADD || operator === operators.SUBTRACT)
        {
            numA = Math.ceil(Math.random()*999); // random number between 1 and 999
            numB = Math.ceil(Math.random()*999); // random number between 1 and 999
        }
        else
        {
            numA = Math.ceil(Math.random()*99); // random number between 1 and 99
            numB = Math.ceil(Math.random()*99); // random number between 1 and 99
        }
    }
    else
    {
        console.log("Unhandled Exception: Difficulty undefined");
    }


    if(operator === operators.SUBTRACT || operator === operators.DIVIDE || operator === operators.MODULUS)
    { // if subtraction, division or modulus, make sure numA >= numB
        if(numA < numB)
        {
            let tempNum = numA;
            numA = numB;
            numB = tempNum;
        }
    }
    if(operator === operators.DIVIDE) // if division question, make sure numA is divisible by numB
    {
        numA -= numA%numB;
    }


    while(operator >= 6 || operator <=0) // checking to make sure operator was generated correctly
    {
        console.log("Error: operator exception");
        console.log("Generating new question.");
        let operator = Math.floor(Math.random()*5)+1;
    }

    let answer = 0;
    //generate correct answer
    if(operator === operators.ADD) //addition
    {
        answer = numA + numB;
    }
    else if(operator === operators.SUBTRACT) //subtraction
    {
        answer = numA - numB;
    }
    else if(operator === operators.MULTIPLY) //multiplication
    {
        answer = numA * numB;
    }
    else if(operator === operators.DIVIDE) //division
    {
        answer = numA / numB;
    }
    else if(operator === operators.MODULUS) //modulus
    {
        answer = numA % numB;
    }
    console.log(`${numQuestions}) ${numA}${operatorString(operator)}${numB} = ?`);  //console.log seperate from prompt
    let input = prompt("");                                                         //because prompt acts weird with linebreaks

    if(Number(input) === answer) // correct answer
    {
        return true;
    }
    else if(isNaN(input)) // input is a string
    {
        return input;
    }
    else // input is incorrect answer
    {
        return false;
    }

}

function scoring(oldScore, result, mode, lifeCount, printToConsole = true)
{
    let newScore = oldScore;
    
    if(String(result).toUpperCase() === "SKIP" && mode === modes.MAXSCORE) //skip
    {
        if(printToConsole)
        {
            console.log(`${(mode === modes.MAXSCORE) ? "Okay," : "Invalid Input."} Your score: ${oldScore} + 0 = ${newScore}${
                (gameMode === modes.THREEOUT) ? `. ${lifeCount} chance(s) left` : ``}`);
        }
    }
    else if(result === true) //correct answer
    {
        newScore += 10;
        if(printToConsole)
        {
            console.log(`Correct! Your score: ${oldScore} + 10 = ${newScore}${
                (gameMode === modes.THREEOUT) ? `. ${lifeCount} chance(s) left` : ``}`);   
        }
    }
    else if(result === false) //incorrect answer
    {
        if(mode === modes.MAXSCORE)
        {
            newScore -= 5;
            if(printToConsole)
            {
                console.log(`Wrong! Your score: ${oldScore} - 5 = ${newScore}`);
            }
        }
        else if(gameMode === modes.THREEOUT)
        {
            if(printToConsole)
            {
                console.log(`Wrong! Your score: ${oldScore} + 0 = ${newScore}. ${lifeCount} chance(s) left`);
            }
        }
        else
        {
            if(printToConsole)
            {
                console.log("Unhanled Exception: Game Mode not defined!");
            }
        }
    }
    else //invalid inputs such as NaN, undefined, or string other than "skip"
    {
        if(mode === modes.MAXSCORE)
        {
            newScore -= 5;
            if(printToConsole)
            {
                console.log(`Invalid input! Your score: ${oldScore} - 5 = ${newScore}`);
            }
        }
        else if(gameMode === modes.THREEOUT)
        {
            if(printToConsole)
            {
                console.log(`Invalid input! Your score: ${oldScore} + 0 = ${newScore}. ${lifeCount} chance(s) left`);
            }
        }  
        
    }

    return newScore;
}

function endGame(mode, numQuestions, numLives)
{
    //return true if end game conditions are met

    if(mode === modes.MAXSCORE) //Max Score mode
    {
        if(numQuestions >= 20)
        {
            return true;
        }
        else
        {
            return false;
        }
    }
    else if (mode === modes.THREEOUT) //Three Out mode
    {
        if(numLives > 0)
        {
            return false;
        }
        else
        {
            return true;
        }
    }
    else
    {
        console.log("Unhanled Exception: Game Mode not defined!");
        return undefined;
    }

}

function operatorString(op)
{
    if(op === operators.ADD)
    {
        return "+";
    }
    else if(op === operators.SUBTRACT)
    {
        return "-";
    }
    else if(op === operators.MULTIPLY)
    {
        return "*";
    }
    else if(op === operators.DIVIDE)
    {
        return "/";
    }
    else if(op === operators.MODULUS)
    {
        return "%";
    }
    else
    {
        console.log("Unhandled Exception: Invalid operator!")
    }
}