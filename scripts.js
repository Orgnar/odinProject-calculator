function add(first, second){
    return first + second;
}

function subtract(first,second){
    return first - second;
}

function multiply(first,second){
    return first * second;
}

function divide(first,second){
    return first/second;
}

let firstDigit;
let attribute;
let secondDigit;

function operate(operator, first, second){
    switch(operator){
        case "+": return add(first,second);
        break;
        case "-": return subtract(first,second);
        break;
        case "X": return multiply(first,second);
        break;
        case "÷": return divide(first,second);
        break;
    }
}

let clear = document.querySelector(".button-clear");

clear.addEventListener("click", () => {
    if(clear.textContent == "AC"){
        clear.textContent == "CE"
    }else{
        clear.textContent == "AC"
    }
})