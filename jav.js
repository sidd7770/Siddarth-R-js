const player=document.querySelector(".player");
const arrowElement=document.querySelector(".arrow");
const score=document.querySelector(".score");
let playerY=100;
let Playerx = 100;
let arrow = 600;
let arrowY = 100;
let scorex=0;

setInterval(()=>{
    arrow -=15;
    arrowElement.style.left = arrow + "px";
    if(arrow <= -500){
        scorex++;
        score.innerText=scorex;
        arrow = 570;
        let randomY = Math.floor(Math.random()*400)+25;
        arrowY = randomY;
        arrowElement.style.top = arrowY + "px";

    }

},10);
document.addEventListener("keydown",(e)=>{
    console.log(e.key);
    if(e.key === "ArrowUp"){
        playerY -=25;
        if(playerY <0) playerY=0;
    }
    if(e.key === "ArrowDown"){
        playerY +=25;
        if(playerY >355) playerY=355;
    }
     if(e.key === "ArrowLeft"){
        Playerx -=10;
        if(Playerx <0) Playerx=0;
     }
      if(e.key === "ArrowRight"){
        Playerx +=10;
        if(Playerx <0) Playerx=0;
     }

    console.log(playerY)
    player.style.top = playerY + "px";
    player.style.left = Playerx + "px";
    

});

function movearrow(){
    arrow -= 10;
    arrowElement.style.left = arrow + "px";
}

for (let i=0; i<10;i++){
    movearrow()
}