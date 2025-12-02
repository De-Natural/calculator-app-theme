let calcBox = document.querySelector(".calculator")
let bgBtns = document.querySelectorAll(".title span")
let buttons = document.getElementsByClassName('items')
let display = document.getElementById('display')

bgBtnArr = [...bgBtns]

let state = 1

bgBtnArr.forEach((btn, ind)=>{
    btn.onclick = () =>{
        calcBox.className = btn.id
    }
})
calcBox.className = "calculator_first"

allButton = [...buttons]

// console.log(allButton);

let expression = ""

allButton.forEach(button =>{
    button.addEventListener("click", ()=>{
        let value = button.textContent

        if(value === "del"){
            expression = expression.slice(0, -1)
        }
        else if(value === "reset"){
            expression = ""
        }
        else if(value === "="){
            expression = expression.replace(/x/g, "*")

            try{
                expression = eval(expression).toString()
            }
            catch{
                expression = "Error"
            }
        }
        else{
            expression += value
        }

        display.textContent = expression
    })
    
})