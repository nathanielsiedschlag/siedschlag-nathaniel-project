//The below code is in a function, so as to not run anything until "calculate" button is pressed
function calculateTip(billAmount, tipAmount, personCount){
    return (Math.round(100 * (billAmount * (tipAmount / 100) ) / personCount)) / 100;
}

function runTool(){
    //Define variables to use
    const bill = Number(billField.value);
    const tip = Number(tipField.value);
    const people = Number(peopleField.value);

    //Store result as a variable
    const finalTip = calculateTip(bill, tip, people);

    //Delete any old elements first
        const resetParams = result.querySelectorAll("p");
        for (const resetParam of resetParams){
          resetParam.remove();
        }

    //Reject negavie values
    if(bill < 0 || tip < 0){
        displayResults("You can't have negative values!");
    }
    //Display results for 1 person
    else if(people === 1){
        displayResults(`You should leave a $${finalTip} tip.`)
    }
    //Display results for several people
    else{
        //Add new result fields
        for(let i = 1; i < (people + 1); i++){
            displayResults(`Person ${i} should leave a $${finalTip} tip.`)
        }
    }
}

function displayResults(message){
    outputField = document.createElement("p");
    outputField.textContent = message;
    result.append(outputField);
    
}

calculate.addEventListener("click", runTool);