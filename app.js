let gameseq=[];
let userseq=[];

let btns = ["red" , "blue" , "yellow" , "purple"];  //for randomly flash the button

let started = false; //game start or not
let level = 0; //game level

let h2 = document.querySelector("h2");

let highScore = localStorage.getItem("highScore") || 0;
let highScoreDisplay = document.querySelector("#high-score");
highScoreDisplay.innerText = `High Score : ${highScore}`;

document.addEventListener("keypress" , function(){   //button was clicked
    if(started == false){
        console.log(("game started"));
        started = true;

        levelUp();
    }    
});

function gameFlash(btn){   //flash the button
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    } , 300);
}

function userFlash(btn){   //flash the button by user
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    } , 300);
}

function levelUp(){   //level up when you are right or game start
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`;

    //random btn choose
    let randind = Math.floor(Math.random() * 4);
    let randclr = btns[randind];
    let randbtn = document.querySelector(`.${randclr}`);
    // console.log(randclr);
    gameseq.push(randclr)
    gameFlash(randbtn);
}

function checkAns(ind){
    // console.log("current level : " , level);
    if(userseq[ind] === gameseq[ind]){
        // console.log("same value");
        if(userseq.length == gameseq.length){
            setTimeout(levelUp , 1000);
        }
    }else{
        if(level > highScore){
            highScore = level;
            localStorage.setItem("highScore", highScore);
            highScoreDisplay.innerText = `High Score : ${highScore}`;
        }

        h2.innerHTML = `game over! your score was <b>${level} </b> <br> press any key to start`;
        document.querySelector("body").style.backgroundColor= "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        } , 150);
        reset();
    }
}

function btnPress(){
    console.log(this);
    let btn = this;
    userFlash(btn);

    let userclr = btn.getAttribute("id");
    console.log(userclr);
    userseq.push(userclr);

    checkAns(userseq.length-1);
}

let allbtns = document.querySelectorAll(".btn"); 
for(btn of allbtns){
    btn.addEventListener("click" , btnPress);
}

function reset(){
    started = false;
    gameseq = [];
    userseq = [];
    level = 0;
}