const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = ["","","","","","","","",""];

let currentPlayer = "X";
let gameActive = true;
let mode = "player";

let xScore = 0;
let oScore = 0;
let drawScore = 0;

const popup = document.getElementById("popup");
const winnerText = document.getElementById("winnerText");

const wins = [

[0,1,2],
[3,4,5],
[6,7,8],

[0,3,6],
[1,4,7],
[2,5,8],

[0,4,8],
[2,4,6]

];

function setMode(selectedMode){

mode = selectedMode;

restartGame();
}

cells.forEach(cell=>{

cell.addEventListener("click",handleClick);

});

function handleClick(){

const index = this.dataset.index;

if(board[index]!=="" || !gameActive){
return;
}

makeMove(index,currentPlayer);

if(mode==="computer" &&
currentPlayer==="O" &&
gameActive){

setTimeout(aiMove,600);
}
}

function makeMove(index,player){

board[index]=player;

cells[index].textContent=player;

cells[index].classList.add(
player.toLowerCase()
);

checkWinner();
}

function checkWinner(){

let winnerFound=false;

for(let combo of wins){

const[a,b,c]=combo;

if(
board[a] &&
board[a]===board[b] &&
board[a]===board[c]
){

winnerFound=true;

combo.forEach(i=>{

cells[i].classList.add("win");

});

showWinner(currentPlayer);

if(currentPlayer==="X"){

xScore++;
document.getElementById("xScore").innerText=xScore;

}else{

oScore++;
document.getElementById("oScore").innerText=oScore;
}

break;
}
}

if(winnerFound){

gameActive=false;
return;
}

if(!board.includes("")){

drawScore++;

document.getElementById("drawScore").innerText=drawScore;

winnerText.innerHTML="🤝 DRAW MATCH";

popup.style.display="flex";

gameActive=false;

return;
}

currentPlayer=
currentPlayer==="X" ? "O" : "X";

statusText.innerHTML=
currentPlayer==="X"
?
"⚡ PLAYER X TURN"
:
"⚡ PLAYER O TURN";
}

function aiMove(){

let empty=[];

board.forEach((cell,index)=>{

if(cell===""){

empty.push(index);

}

});

if(empty.length===0){
return;
}

let move=

empty[
Math.floor(
Math.random()*empty.length
)
];

makeMove(move,"O");
}

function showWinner(player){

winnerText.innerHTML=
`🏆 PLAYER ${player} WINS`;

popup.style.display="flex";
}

function closePopup(){

popup.style.display="none";

restartGame();
}

function restartGame(){

board=["","","","","","","","",""];

currentPlayer="X";

gameActive=true;

statusText.innerHTML=
"⚡ PLAYER X TURN";

cells.forEach(cell=>{

cell.textContent="";

cell.classList.remove(
"x",
"o",
"win"
);

});
}

document
.getElementById("restart")
.addEventListener(
"click",
restartGame
);