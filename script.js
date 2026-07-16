// =====================
// PROJECT LUNAR
// SCRIPT
// =====================



const message = `

Happy Birthday Shrasta ❤️


Today is a special day because it celebrates you.


I wanted to create something small,
but meaningful,
something made just for you.


I hope this brings a smile to your face.


May your 16th year be full of happiness,
beautiful memories,
and dreams coming true.


Happy Birthday ✨


`;



let index = 0;





// OPEN LETTER


function openEnvelope(){


document
.getElementById("intro")
.classList
.add("hidden");



document
.getElementById("letter")
.classList
.remove("hidden");



typeLetter();


}







// TYPE EFFECT


function typeLetter(){


let box =
document.getElementById("text");



if(index < message.length){


box.innerHTML +=
message.charAt(index);



index++;


setTimeout(typeLetter,40);



}

else{


document
.getElementById("next")
.classList
.remove("hidden");


}


}






// GALLERY


function showGallery(){


document
.getElementById("letter")
.classList
.add("hidden");



document
.getElementById("gallery")
.classList
.remove("hidden");


}







// FINAL SURPRISE


function finale(){


document
.getElementById("gallery")
.classList
.add("hidden");



document
.getElementById("final")
.classList
.remove("hidden");



createHearts();


}







// FLOATING HEARTS


function createHearts(){


let container =
document.getElementById("hearts");



for(let i=0;i<40;i++){


let heart =
document.createElement("span");



heart.innerHTML="❤️";



heart.style.position="fixed";

heart.style.left =
Math.random()*100+"vw";


heart.style.bottom="-20px";


heart.style.fontSize =
Math.random()*25+15+"px";


heart.style.animation =
"float 5s linear";



container.appendChild(heart);



}



}



// HEART ANIMATION


const style =
document.createElement("style");


style.innerHTML=`

@keyframes float{

from{

transform:translateY(0);

opacity:1;

}


to{

transform:translateY(-100vh);

opacity:0;

}

}

`;


document.head.appendChild(style);
