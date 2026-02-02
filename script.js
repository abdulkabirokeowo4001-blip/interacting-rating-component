const number1 = document.getElementById("num1")
let answer1 = true
const number2 =document.getElementById('num2')
let answer2 = true

function touchMe(element){
    console.log(element.id)
    if(answer1 === answer2){
        number1.style.background = 'hsl(0, 100%, 100%)'
    //     number1.style.hover.background = "hsl(0, 100%, 100%)"
    //     answer1 = number2 
    // }else if(answer1 === false){
    //     number1.style.background = 'hsl(217, 12%, 63%)'
    //     answer1 = true
    console.log(element.id)
    }else if(answer2 === answer1){
    number1.style.background = "hsl(217, 12%, 63%)"
    number2.style.background = 'hsl(0, 100%, 100%)'
}
}
function(){
    windows.location.display
}