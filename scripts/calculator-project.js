let calculation = localStorage.getItem('calculation') || "";

           let display =  document.querySelector(".js-calculation");
          calculation === " " ? display.innerHTML = 0 : display.innerHTML = calculation;
function updateCalculation(n){
    calculation +=  n;
    display.innerHTML = calculation;
    display.style.animation = 'none';
    display.offsetHeight;
    display.style.animation = null;

            localStorage.setItem('calculation', calculation);
}

