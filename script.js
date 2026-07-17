function animateCounter(id, target, speed){

    let count = 0;

    const element = document.getElementById(id);

    const increment = Math.ceil(target / speed);

    const timer = setInterval(() => {

        count += increment;

        if(count >= target){

            count = target;

            clearInterval(timer);

        }

        element.innerHTML = count + "+";

    },20);

}

animateCounter("students",5600,200);

animateCounter("faculty",500,100);

animateCounter("labs",110,60);
animateCounter("Papers",8500,200);
document.getElementById("founded").innerHTML="1909";
const backToTop = document.getElementById("backToTop");

window.onscroll = function () {

    if (document.documentElement.scrollTop > 300) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

};

backToTop.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});
const galleryImages=document.querySelectorAll(".gallery img");

const lightbox=document.getElementById("lightbox");

const lightboxImg=document.getElementById("lightbox-img");

const close=document.querySelector(".close");

galleryImages.forEach(image=>{

image.addEventListener("click",()=>{

lightbox.style.display="flex";

lightboxImg.src=image.src;

});

});

close.addEventListener("click",()=>{

lightbox.style.display="none";

});

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.style.display="none";

}

});
window.addEventListener("load",()=>{

const loader=document.getElementById("loader");
const page=document.getElementById("page");

setTimeout(()=>{

loader.style.opacity="0";

page.classList.add("show");

setTimeout(()=>{

loader.style.display="none";

},900);

},1800);

});
const texts = [
    "Excellence in Science",
    "Engineering & Innovation",
    "World-Class Research",
    "Welcome to IISc Bangalore"
];

let textIndex = 0;
let charIndex = 0;

const typing = document.getElementById("typing");

function typeText() {

    if (charIndex < texts[textIndex].length) {

        typing.innerHTML += texts[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeText, 80);

    } else {

        setTimeout(eraseText, 1800);

    }

}

function eraseText() {

    if (charIndex > 0) {

        typing.innerHTML = texts[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseText, 40);

    } else {

        textIndex++;

        if (textIndex >= texts.length) {

            textIndex = 0;

        }

        setTimeout(typeText, 300);

    }

}

typeText();
const cards = document.querySelectorAll(".department-card");

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 16;
        const rotateX = ((y / rect.height) - 0.5) * -16;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";

    });

});