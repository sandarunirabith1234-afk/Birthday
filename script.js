const openBtn = document.getElementById("openBtn");
const surprise = document.getElementById("surprise");

openBtn.addEventListener("click", () => {

surprise.style.display = "block";

window.scrollTo({
top: document.body.scrollHeight,
behavior: "smooth"
});

startConfetti();

});

const slides = document.querySelectorAll(".slide");

let current = 0;

setInterval(() => {

slides[current].classList.remove("active");

current++;

if(current >= slides.length){
current = 0;
}

slides[current].classList.add("active");

},3000);

const musicBtn = document.getElementById("musicBtn");
const music = document.getElementById("music");

musicBtn.addEventListener("click", () => {

music.play();

musicBtn.innerHTML = "🎶 Playing";

});

function startConfetti(){

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for(let i=0;i<200;i++){

particles.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
r:Math.random()*6+2,
d:Math.random()*200
});

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="white";

particles.forEach(p=>{

ctx.beginPath();
ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
ctx.fill();

});

update();

requestAnimationFrame(draw);

}

function update(){

particles.forEach(p=>{

p.y += 2;

if(p.y > canvas.height){
p.y = -10;
}

});

}

draw();

}