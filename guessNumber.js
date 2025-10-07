// const prompt = require('prompt-sync')();
 document.addEventListener("DOMContentLoaded", () => {
let  btn = document.querySelector('.btn');
let mainConatainer = document.querySelector('#mainContainer');
let card = document.querySelector('.card');
let userGuess = document.querySelector('#input');
let submitBtn = document.querySelector('#btn1');
let resetBtn = document.querySelector('#btn2');
let chancesLeft = document.querySelector("#attempts");
let usesValue = document.querySelector('#para');

btn.addEventListener("click",()=>{
    card.style.display = "none";
    mainConatainer.style.display = "block";
    mainConatainer.style.display = "flex";


})
 
let randomGuess = Math.floor( Math.random()*100)
// console.log(randomGuess)
let totalChances = 10;
let valueArr = [];
  let concat 
submitBtn.addEventListener("click", () => {
     
    const guessVal = userGuess.value;
     
    
     if (guessVal !== ""||guessVal >= 100 ||guessVal < 0){
   valueArr.push(guessVal)
  concat = valueArr.join(",")
          usesValue.textContent = concat
  
    
    }
 
     
   

    
    if (guessVal <  0 || guessVal >= 100 || isNaN(guessVal) || guessVal == "" ) {
       
      chancesLeft.textContent = `please enter a right value`
      userGuess.value =''
   
        alert("please enter a value is greater then 0 and less then 100 ")
  
        return; 
    }

   
    if (guessVal == randomGuess) {
         
         chancesLeft.textContent = `you won value is ${randomGuess}`
         
        submitBtn.style.display = "none"
        

    } else if (guessVal > randomGuess) {
          chancesLeft.textContent =`Guess  value  is big. ${totalChances - 1} chances left`;
          
        } else {
            chancesLeft.textContent =  `Guess   value is low. ${totalChances - 1} chances left`;
             
    }

   
    totalChances--;
    userGuess.value = "";

 
    if (totalChances === 0 && guessVal !== randomGuess) {
         chancesLeft.textContent =  ` Game over ${totalChances} chances left . Random value is ${randomGuess} `

         submitBtn.style.display= "none"
    }
    
});

resetBtn.addEventListener('click',()=>{
    userGuess.value = "";
    totalChances = 10;
    chancesLeft.textContent = " "
    submitBtn.style.display = "block"
    usesValue.textContent = ""
    valueArr = []
   randomGuess = Math.floor( Math.random()*100)
 
})
 })






 


 
 
