let text = "Md Saiful Islam ";
let i = 0;
let isDeleting = false;
let defaultTitle = "Personal Web Page"; // fallback title

function typeEffect() {
    let speed = isDeleting ? 100 : 200;
    let currentText = text.substring(0, i);

    // fallback title
    document.title = currentText.length > 0 ? currentText : defaultTitle;

    if (!isDeleting && i < text.length) {
        i++;
    } else if (isDeleting && i > 0) {
        i--;
    } else {
        isDeleting = !isDeleting;
        speed = 1000; // pause at end/start
    }

    setTimeout(typeEffect, speed);
}
typeEffect();


/* Sticky Navbar
window.addEventListener("scroll", function () {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 50) {
        navbar.classList.add("sticky");
    } else {
        navbar.classList.remove("sticky");
    }
});*/

var acc = document.getElementsByClassName("accordion");


for (i = 0; i < acc.length; i++) {
    acc[i].addEventListener("click", function () {
        var panel = this.nextElementSibling;
        if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
        } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
        }
    });
}

document.addEventListener("DOMContentLoaded", function () {
    const typedEl = document.querySelector(".type-text");

    if (typedEl) {
        new Typed(typedEl, {
            strings: [
                '<span class="highlight">UI/UX</span> Designer',
                '<span class="highlight">Web</span> Designer',
                '<span class="highlight">Web</span> Developer',
            ],
            typeSpeed: 120,
            backSpeed: 60,
            startDelay: 0,
            backDelay: 200,
            loop: true,
            showCursor: false,
            smartBackspace: true,
        });
    }
});

/*/ Navbar Load
fetch("home.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("home").innerHTML = data;
    });
*/
document.addEventListener("DOMContentLoaded", () => {
    // Circle animation function
    function animateCircles() {
        document.querySelectorAll(".circle").forEach(circle => {
            let percent = circle.getAttribute("data-percent");
            let skillName = circle.getAttribute("data-skill");
            let span = circle.querySelector("span");
            let deg = 0;
            let value = 0;
            let speed = 20;

            let progress = setInterval(() => {
                if (value >= percent) {
                    clearInterval(progress);
                    span.textContent = skillName;
                } else {
                    value++;
                    deg = (360 * value) / 100;
                    circle.style.background = `conic-gradient(#ff004f ${deg}deg, #ddd 0deg)`;
                    span.textContent = value + "%";
                }
            }, speed);
        });
    }

    // Intersection Observer
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCircles();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        observer.observe(aboutSection);
    }

});

VANTA.NET({
    el: "#vanta-bg",
    mouseControls: true,
    touchControls: true,
    minHeight: 200.00,
    minWidth: 200.00,
    scale: 1.00,
    scaleMobile: 1.00,
    color: 0x00ffff,
    backgroundColor: 0x0a0a0a,
    points: 14.00,
    maxDistance: 28.00
});