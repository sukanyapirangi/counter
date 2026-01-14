const countValue = document.getElementById("count");
const increaseBtn = document.getElementById("Increase");
const decreaseBtn = document.getElementById("Decrease");
const resetBtn = document.getElementById("Reset");

let count= 0;

increaseBtn.addEventListener("click",()=>{
    count++;
    countValue.innerText= count;
});

decreaseBtn.addEventListener("click",()=>{
    count--;
    countValue.innerText= count;
});

resetBtn.addEventListener("click",()=>{
    count=0;
    countValue.innerText= count;
});