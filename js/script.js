//The below code is in a function, so as to not run anything until "calculate" button is pressed
function runTool(){
    //Define variables to use
    const bill = Number(billField.value);
    const tip = Number(tipField.value);
    // The following line is broken and commented out
    // const people = Number(peopleField.value);

    if(bill < 0 || tip < 0){
        result.textContent = "You can't have negative values!"
    }
    //The above "result" in "result.textContent" is being detected as a variable and not an element class...

}

calculate.addEventListener("click", runTool);