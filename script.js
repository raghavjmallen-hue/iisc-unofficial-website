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
window.addEventListener("scroll",function(){

    const navbar=document.querySelector(".navbar");

    if(window.scrollY>80){

        navbar.classList.add("scrolled");

    }else{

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