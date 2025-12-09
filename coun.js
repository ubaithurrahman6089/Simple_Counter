const increbtn = document.getElementById("inc");
const decbtn = document.getElementById("dec");
const rstbtn = document.getElementById("rst");
const labe = document.getElementById("lab");
let counter = 0;


decbtn.onclick = function()
{
    counter--;
    labe.textContent = counter;
}

rstbtn.onclick = function()
{
    counter = 0;
    labe.textContent = counter;
}

increbtn.onclick = () => {
    counter ++;
    labe.textContent = counter;
}

console.log(Math.sqrt(16));
console.log(Math.round(5.3));
console.log(Math.max(16,67));
console.log(Math.random(80));
    
