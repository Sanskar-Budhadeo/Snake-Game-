const board = document.querySelector(".board");
const scoreNum = document.querySelector("#score")
const startBtn = document.querySelector(".start-btn")
const restartBtn = document.querySelector(".restart-btn")
const gameOver = document.querySelector(".game-over")
const startgame = document.querySelector(".start-game")
const modal = document.querySelector(".modal")
const blockHeight = 80; 
const blockWidth = 80;

let cols = Math.floor(board.clientWidth / blockWidth);
let rows = Math.floor(board.clientHeight / blockHeight);
let intervalId = null
let direction ="down"
let food ={x:Math.floor(Math.random()*rows), y:Math.floor(Math.random()*cols)}
let score = 0
const blocks =[];
const snake = [{
    x:1, y:3
}]

for(let row = 0; row < rows; row++){
    for(let col = 0; col< cols; col++){
       let block = document.createElement('div')
       block.classList.add("blocks")
       board.append(block) 
        block.textContent = `${row}-${col}`
        blocks[`${row}-${col}`] = block
    }
}

function render(){
    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add("food")

    if(direction==="left"){
        head = { x:snake[0].x, y:snake[0].y - 1}
    }
    else if(direction ==="right"){
        head = { x:snake[0].x, y:snake[0].y + 1}
    }
    else if(direction==="down"){
        head = { x:snake[0].x + 1, y:snake[0].y}
    }
    else if(direction==="up"){
        head = { x:snake[0].x - 1, y:snake[0].y}
    }
    snake.forEach(el=>{
        blocks[`${el.x}-${el.y}`].classList.remove("fill")
    })
    if(head.x < 0 || head.x >= rows || head.y >= cols){
        modal.style.display = "flex"
        gameOver.style.display = "flex"
        startgame.style.display = "none"
        clearInterval(intervalId)
    }
     snake.unshift(head)
     snake.pop()

     if(head.x===food.x && head.y===food.y){
        blocks[`${food.x}-${food.y}`].classList.remove("food")
       score++
       scoreNum.textContent = score;
       food ={x:Math.floor(Math.random()*rows), y:Math.floor(Math.random()*cols)}
       snake.unshift(head)
     }

    snake.forEach((el)=>{
        blocks[`${el.x}-${el.y}`].classList.add("fill")
    })
}

startBtn.addEventListener("click", ()=>{
   modal.style.display = "none"
intervalId= setInterval(()=>{
    
    render()
},300)

document.addEventListener("keydown", (event)=>{
           if(event.key==="ArrowLeft"){
            direction = "left"
           }
           else if(event.key==="ArrowRight"){
            direction = "right"
           }
           else if(event.key==="ArrowUp"){
            direction = "up"
           }
           else if(event.key==="ArrowDown"){
            direction = "down"
           } 
})
})
