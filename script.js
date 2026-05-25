const changeColor = function(){
    const hexa = "1234567890ABCDEF"
    let color = '#'
    for(let i = 1;i<=6;i++){
        color += hexa[Math.floor(Math.random()*16)]
    }
    return color;
}
// console.log(changeColor())


const changeTheColor = function(){
    const newColor = changeColor();
    document.body.style.backgroundColor = newColor;
    colorBox.style.backgroundColor = newColor
    span.innerHTML = newColor
    
}
const span = document.querySelector("#color-name")
const colorBox = document.querySelector('#color-box')
const button = document.querySelector('button').addEventListener('click',changeTheColor)



