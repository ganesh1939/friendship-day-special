// =============================
// Floating Hearts Generator
// =============================

const hearts = document.querySelector(".hearts");

if (hearts) {

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("span");

        heart.style.left = Math.random() * 100 + "%";

        heart.style.animationDelay = Math.random() * 10 + "s";

        heart.style.animationDuration = 8 + Math.random() * 8 + "s";

        heart.style.transform =
            "scale(" + (0.5 + Math.random()) + ") rotate(45deg)";

        hearts.appendChild(heart);

    }

}

// =============================
// Card Animation
// =============================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px) scale(1.05)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});

// =============================
// Image Animation
// =============================

const image = document.querySelector(".image img");

if(image){

image.addEventListener("click",()=>{

image.style.transform="scale(1.1) rotate(8deg)";

setTimeout(()=>{

image.style.transform="scale(1)";

},500);

});

}

// =============================
// Welcome Message
// =============================

window.onload=()=>{

setTimeout(()=>{

alert("🌸 Happy Friendship Day Rohini ❤️");

},1000);

}

// =============================
// Scroll Button
// =============================

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.style.position="fixed";
topBtn.style.right="20px";
topBtn.style.bottom="20px";

topBtn.style.width="50px";
topBtn.style.height="50px";

topBtn.style.borderRadius="50%";

topBtn.style.border="none";

topBtn.style.background="#ff4d88";

topBtn.style.color="white";

topBtn.style.fontSize="22px";

topBtn.style.cursor="pointer";

topBtn.style.display="none";

topBtn.style.zIndex="999";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>250){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}

// =============================
// Mouse Sparkles
// =============================

document.addEventListener("mousemove",(e)=>{

const star=document.createElement("div");

star.innerHTML="✨";

star.style.position="fixed";

star.style.left=e.clientX+"px";

star.style.top=e.clientY+"px";

star.style.pointerEvents="none";

star.style.fontSize="12px";

star.style.opacity="1";

star.style.transition="1s";

document.body.appendChild(star);

setTimeout(()=>{

star.style.opacity="0";

star.style.transform="translateY(-30px)";

},10);

setTimeout(()=>{

star.remove();

},1000);

});

// =============================
// Button Ripple Effect
// =============================

document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("click",function(e){

const ripple=document.createElement("span");

ripple.style.position="absolute";

ripple.style.width="20px";

ripple.style.height="20px";

ripple.style.background="rgba(255,255,255,.7)";

ripple.style.borderRadius="50%";

ripple.style.left=e.offsetX+"px";

ripple.style.top=e.offsetY+"px";

ripple.style.transform="scale(0)";

ripple.style.animation="ripple .6s linear";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});

// =============================
// Console Message 😄
// =============================

console.log("Website Created By Ganesh ❤️");