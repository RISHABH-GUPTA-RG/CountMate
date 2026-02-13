// document.getElementById("count-el").innerText = 5

// change the count-el in the HTML to reflect the new count

// camelCase
let countEl = document.getElementById("count-el");
let saveEl = document.getElementById("save-el");


let count = 0;
let saveHistory = localStorage.getItem("history");

if(saveHistory){
    saveEl.textContent = saveHistory;
}

function increment() {
    count = count + 1;
    countEl.textContent = count;
}

function save(){
    let countStr = count + ' - ';
    saveEl.textContent += countStr;
    countEl.textContent = 0;
    localStorage.setItem("history",saveEl.textContent);
    count = 0;
}
