/*
Project-02 — Daily Expense Checker (MENTEE JS)

Follow each step exactly.

STEP 1 — Select elements:
  plannedInput  = document.getElementById("planned")
  actualInput   = document.getElementById("actual")
  checkBtn      = document.getElementById("checkBtn")
  resultElement = document.getElementById("result")

STEP 2 — Add click event:
  checkBtn.addEventListener("click", checkBudget)

STEP 3 — Create function checkBudget():
  - Read values using Number(...)
  - Validate numbers
  - Calculate difference = actual - planned
  - Create 'message' variable
  - Use if/else with comparison + logical operators
  - Write final message using resultElement.textContent
  - Log typeof for planned, actual, difference
*/


const plannedInput = document.getElementById("planned");
const actualInput = document.getElementById("actual");
const checkBtn = document.getElementById("checkBtn");
const resultElement = document.getElementById("result");


// Event listener to run function when button is clicked
checkBtn.addEventListener("click", checkBudget);


// function
function checkBudget(){
    
    // Variables to hold input value
    const plannedValue = plannedInput.value
    const actualValue = actualInput.value


    // Checking if input fields are empty
    if(plannedValue === "" || actualValue === ""){
        return;    
    }

    // Converting input values to number
    const planned = Number(plannedValue);
    const actual = Number(actualValue);


    // Validating if value is number
    if(isNaN(planned) || isNaN(actual)){
        return;
    }

    const difference = actual - planned;
    let message;


    if(difference === 0){
        message = "You spent your entire budget for the day"
    }else if(difference > 0){
        message = `You went over your budget by $${difference}`
    }else{
        message = `You actually spent $${Math.abs(difference)} less from your entire budget of $${planned}`
    }

    resultElement.textContent = message


    // Logging type of for planned, actual and difference
    console.log(`typeof planned: ${typeof planned}, typeof actual: ${typeof actual}, typeof difference: ${typeof difference}`)
    
};



