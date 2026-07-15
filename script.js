const open = document.getElementById("open");
const letter = document.getElementById("letter");
const intro = document.getElementById("intro");


// Open Letter Button
open.onclick = () => {

    intro.style.display = "none";
    letter.classList.remove("hidden");

};



// Floating blue hearts
setInterval(()=>{

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "💙";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (Math.random()*20+15) + "px";

    heart.style.animationDuration = (Math.random()*4+4) + "s";


    document.body.appendChild(heart);


    setTimeout(()=>{

        heart.remove();

    },8000);


},350);





// YES BUTTON
document.getElementById("yes").onclick = ()=>{


document.body.innerHTML = `

<div class="card yes-page">

<div class="happy-bear">
🧸🤍🧸
</div>

<h1>YAY!! 💙</h1>

<p>
You said YES!! 🥹💙
</p>

<p>
I'm so happy!!
</p>

</div>

`;


// Confetti
const duration = 5000;

const animationEnd = Date.now() + duration;


(function frame(){


confetti({

particleCount:8,

angle:60,

spread:70,

origin:{
x:0
}

});


confetti({

particleCount:8,

angle:120,

spread:70,

origin:{
x:1
}

});


if(Date.now() < animationEnd){

requestAnimationFrame(frame);

}


})();


};






// NO BUTTON
document.getElementById("no").onclick = ()=>{


document.body.innerHTML = `

<div class="card no-page">

<div class="sad-bear">
🥺🧸
</div>

<h1>Aww, Try Again 💔</h1>

<p>

</p>


<button onclick="location.reload()">

Go Back

</button>


</div>

`;

};