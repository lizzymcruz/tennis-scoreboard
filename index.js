
let p1Point = document.getElementById("p1-point")
let p2Point = document.getElementById("p2-point")
let p1Game = document.getElementById("p1-game")
let p2Game = document.getElementById("p2-game")
let p1Set = document.getElementById("p1-set")
let p2Set = document.getElementById("p2-set")
let p1Result = document.getElementById("p1-result")
let p2Result = document.getElementById("p2-result")
let p1Prev = document.getElementById("p1-prevset")
let p2Prev = document.getElementById("p2-prevset")
let scoreP1 = 0
let scoreP2 = 0
let pointGame1 = 0
let pointGame2 = 0
let pointSet1 = 0
let pointSet2 = 0
let setHistory = 0

function addpointP1(){
    if (scoreP1 < 4){
        scoreP1 += 1
        if(scoreP1 === 1){
        p1Point.textContent = "15"
       }
        else if(scoreP1 === 2){
        p1Point.textContent = "30"
       }
        else if(scoreP1 === 3){
        p1Point.textContent = "40"
       }
        else if(scoreP1 === 4){
        gameWin()
        }
    }
    
}

function addpointP2(){
    if (scoreP2 < 4){
        scoreP2 += 1
        if(scoreP2 === 1){
        p2Point.textContent = "15"
       }
        else if(scoreP2 === 2){
        p2Point.textContent = "30"
       }
        else if(scoreP2 === 3){
        p2Point.textContent = "40"
       }
        else if(scoreP2 === 4){
        gameWin()
        }
    }
    
}

function gameWin(){
    if(scoreP1 === 4 ){
    pointGame1 += 1
    p1Game.textContent = pointGame1
    scoreP1 = 0
    scoreP2 = 0
    p1Point.textContent = scoreP1
    p2Point.textContent = scoreP2
    setWin()
    }
    if(scoreP2 === 4 ){
    pointGame2 += 1
    p2Game.textContent = pointGame2
    scoreP1 = 0
    scoreP2 = 0
    p1Point.textContent = scoreP1
    p2Point.textContent = scoreP2
    setWin()
    }
}



function setWin(){
    if(pointGame1 >= 6 && pointGame1 - pointGame2 >= 2 ){
    pointSet1 += 1
    p1Set.textContent = pointSet1
    showSet()
    }
    if(pointGame2 >= 6 && pointGame2 - pointGame1 >= 2 ){
    pointSet2 += 1
    p2Set.textContent = pointSet2
    showSet()
    }
}

function showSet(){
    if(pointGame1 >= 6 && pointGame1 - pointGame2 >= 2 ){
    setHistory = "Player 1:" + " " + pointGame1 + " - " + "Player 2:" + " " + pointGame2
    p1Prev.innerHTML += setHistory + "<br>"
    pointGame1 = 0
    pointGame2 = 0
    p1Game.textContent = 0
    p2Game.textContent = 0
    matchWin()
    }
    if(pointGame2 >= 6 && pointGame2 - pointGame1 >= 2 ){
    setHistory = "Player 2:" + " " + pointGame2 + " - " + "Player 1:" + " " + pointGame1
    p1Prev.innerHTML += setHistory + "<br>"
    pointGame1 = 0
    pointGame2 = 0
    p1Game.textContent = 0
    p2Game.textContent = 0
    matchWin()
    }
}

function matchWin(){
    if(pointSet1 === 2 ){
    p1Result.textContent = "Player 1 Wins!"
    }
   if(pointSet2 === 2 ){
    p2Result.textContent = "Player 2 Wins!"
    }
}

function newGame(){
    scoreP1 = 0
    scoreP2 = 0
    pointGame1 = 0
    pointGame2 = 0
    pointSet1 = 0
    pointSet2 = 0
    setHistory = 0
p1Point.textContent = 0
p2Point.textContent = 0
p1Game.textContent = 0
p2Game.textContent = 0
p1Set.textContent = 0
p2Set.textContent = 0
p1Prev.innerHTML = ""
p1Prev.innerHTML = ""
p1Result.textContent = ""
p2Result.textContent = ""
}

