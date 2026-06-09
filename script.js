/*========================================

SCRIPT.JS

Premium Portfolio

========================================*/

/* ===============================
   MOBILE MENU
=============================== */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}

/* ===============================
   TYPING EFFECT
=============================== */

const words = [

    "Java Developer",

    "Web Developer",

    "AI Enthusiast",

    "Software Engineer"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typingText = document.getElementById("typing");

function typeEffect() {

    if (!typingText) return;

    const current = words[wordIndex];

    if (!deleting) {

        typingText.innerHTML =
            current.substring(0, charIndex++);

        if (charIndex > current.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    } else {

        typingText.innerHTML =
            current.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();

/* ===============================
   SCROLL ANIMATION
=============================== */

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("fade");

            }

        });

    },

    {

        threshold: 0.2

    }

);

document.querySelectorAll(

    ".card,.project-card,.about-card,.edu-card,.contact-item"

).forEach((item) => {

    observer.observe(item);

});

/* ===============================
   BACK TO TOP BUTTON
=============================== */

const topButton = document.createElement("div");

topButton.className = "top-btn";

topButton.innerHTML = "↑";

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topButton.style.display = "flex";

    } else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/* ===============================
   NAVBAR SHADOW
=============================== */

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.5)";

    } else {

        header.style.boxShadow = "none";

    }

});

/* ===============================
   ACTIVE NAV LINK
=============================== */

const sections =
    document.querySelectorAll("section");

const navItems =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop;

        const height = section.clientHeight;

        if (pageYOffset >= top - 120) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {

            link.classList.add("active");

        }

    });

});

/* ===============================
   PROFILE IMAGE ROTATION
=============================== */

const profile =
    document.querySelector(".hero-image img");

if (profile) {

    profile.addEventListener("mouseenter", () => {

        profile.style.transform =
            "rotate(5deg) scale(1.05)";

    });

    profile.addEventListener("mouseleave", () => {

        profile.style.transform =
            "rotate(0deg) scale(1)";

    });

}

/* ===============================
   PROJECT CARD EFFECT
=============================== */

document.querySelectorAll(".project-card")

.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const x =
            e.offsetX / card.clientWidth * 100;

        const y =
            e.offsetY / card.clientHeight * 100;

        card.style.background =

            `radial-gradient(circle at ${x}% ${y}%,

rgba(0,255,255,.15),

rgba(255,255,255,.05))`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background =

            "rgba(255,255,255,.06)";

    });

});

/* ===============================
   PARTICLE EFFECT
=============================== */

for (let i = 0; i < 20; i++) {

    const dot =
        document.createElement("span");

    dot.style.position = "fixed";

    dot.style.width = "5px";

    dot.style.height = "5px";

    dot.style.borderRadius = "50%";

    dot.style.background = "cyan";

    dot.style.opacity = ".4";

    dot.style.left =
        Math.random() * 100 + "%";

    dot.style.top =
        Math.random() * 100 + "%";

    dot.style.animation =
        "floatParticle 10s linear infinite";

    dot.style.animationDelay =
        Math.random() * 5 + "s";

    document.body.appendChild(dot);

}

/* ===============================
   LOADING SCREEN
=============================== */

window.addEventListener("load", () => {

    const loader =
        document.getElementById("loader");

    if (loader) {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 700);

    }

});

/* ===============================
   SCROLL PROGRESS BAR
=============================== */

const progress =
    document.createElement("div");

progress.style.position = "fixed";

progress.style.top = "0";

progress.style.left = "0";

progress.style.height = "4px";

progress.style.background =
    "linear-gradient(90deg,cyan,blueviolet)";

progress.style.zIndex = "9999";

document.body.appendChild(progress);

window.addEventListener("scroll", () => {

    const total =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const percent =
        (window.scrollY / total) * 100;

    progress.style.width =
        percent + "%";

});

/* ===============================
   CONTACT BUTTON
=============================== */

document.querySelectorAll(".btn1")

.forEach(btn => {

    btn.addEventListener("click", () => {

        alert(

            "Thank you for visiting my portfolio! Feel free to contact me."

        );

    });

});

/* ===============================
   CURRENT YEAR
=============================== */

const year =
    new Date().getFullYear();

const footer =
    document.querySelector("footer p:last-child");

if (footer) {

    footer.innerHTML =

        "© " + year +

        " Shreyash Pore | All Rights Reserved";

}

/* ===============================
   CONSOLE MESSAGE
=============================== */

console.log(

    "Welcome to Shreyash Pore Portfolio"

);