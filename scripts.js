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


let screen = document.querySelector("#screen")

for(let i =0; i<10;i++){
    let button = document.querySelector("#button"+i);
    button.addEventListener("click",()=>{
        screen.textContent += button.textContent;
    })
}


let clear = document.querySelector("#button-clear");

clear.addEventListener("click", () => {
    screen.textContent = ''
})

let undo = document.querySelector("#button-undo");

undo.addEventListener("click", () =>{
    screen.textContent = screen.textContent.substring(0,screen.textContent.length - 1);
})