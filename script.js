/* =========================================
   ERFAN PORTFOLIO — MAIN JAVASCRIPT
========================================= */


/* =========================================
   PROJECT DATA
   Add new projects here in the future
========================================= */

const projects = [
    {
        number: "01",
        title: "Afghan Hospital",
        description:
            "A modern and responsive hospital website designed to provide visitors with clear information about services, departments, and contact details.",
        image: "images/afghan-hospital.png",
        technologies: ["HTML", "CSS", "JavaScript"],
        liveLink: "https://erfanesmati1.github.io/afghan-hospital/",
        githubLink: "https://github.com/erfanesmati1/afghan-hospital"
    },

    {
        number: "02",
        title: "Khpalwak Mobile",
        description:
            "A modern mobile phone shop website with a clean interface, responsive layout, product presentation, and interactive elements.",
        image: "images/phone.webp",
        technologies: ["HTML", "CSS", "JavaScript"],
        liveLink: "https://erfanesmati1.github.io/khpalwak-mobile/",
        githubLink: "https://github.com/erfanesmati1/khpalwak-mobile"
    },

    {
        number: "03",
        title: "Calculator",
        description:
            "A simple and responsive calculator application built with JavaScript, featuring a clean interface and interactive calculations.",
        image: "images/calculator.png",
        technologies: ["HTML", "CSS", "JavaScript"],
        liveLink: "https://erfanesmati1.github.io/Calculator/",
        githubLink: "https://github.com/erfanesmati1/Calculator"
    },
    {
        number: "04",
        title: "Domain Recon Tool",
        description:
            "A Python-based cybersecurity reconnaissance tool for DNS analysis, IP information, reverse DNS, and common TCP port scanning.",
        image: "images/domain-recon-tool.png",
        technologies: ["Python", "CustomTkinter", "DNS", "Networking", "Cybersecurity"],
        liveLink: "",
        githubLink: "https://github.com/erfanesmati1/domain-recon-tool"
    },
    {
        number: "05",
        title: "Modern Login Page",
        description:
            "A modern and responsive login page featuring a clean UI, smooth animations, password visibility toggle, and interactive form validation.",
        image: "images/modern-login-page.png",
        technologies: ["HTML", "CSS", "JavaScript"],
        liveLink: "https://erfanesmati1.github.io/modern-Login-page/",
        githubLink: "https://github.com/erfanesmati1/modern-Login-page"
    },
    {

        number: "06",
        title: "IPv4 Subnet Calculator",
        description:
            "A professional IPv4 subnetting tool built with Python and Tkinter. It provides detailed network analysis, CIDR calculations, FLSM and VLSM subnetting, binary representations, host ranges, and subnet information.",
        image: "images/ipv4-subnet-calculator.png",
        technologies: ["Python", "Tkinter", "Networking", "IPv4", "FLSM", "VLSM"],
        liveLink: "https://erfanesmati1.github.io/ipv4-subnet-calculator/",
        githubLink: "https://github.com/erfanesmati1/ipv4-subnet-calculator"
    },

    {
        number: "07",
        title: "Nadiri Dental Clinic",
        description:
            "Naderi Dental Clinic is a modern, responsive dental clinic website built with HTML, CSS, and JavaScript, featuring clinic services, gallery, appointment booking, contact information, and a clean RTL Persian/Dari design.",
        image: "images/nadiri-dental-clinic.png",
        technologies: ["HTML", "CSS", "JavaScript"],
        liveLink: "https://erfanesmati1.github.io/naderi-dental-clinic/",
        githubLink: "https://github.com/erfanesmati1/naderi-dental-clinic"
    },

    {
        number: "08",
        title: "ImagePress — Image Compressor",
        description:
            "A modern, privacy-focused image compressor that lets users compress, resize, and convert images directly in their browser without uploading files to a server.",
        image: "images/imagepress.png",
        technologies: ["HTML", "CSS", "JavaScript", "Canvas API"],
        liveLink: "https://erfanesmati1.github.io/image-compressor/",
        githubLink: "https://github.com/erfanesmati1/image-compressor"
    },
    {
        number: "09",
        title: "Afghanistan Weather",
        description:
            "A modern bilingual weather website providing weather information for all 34 provinces of Afghanistan, with a responsive design and real-time weather data.",
        image: "images/afghanistan-weather.png",
        technologies: ["HTML", "CSS", "JavaScript", "Weather API"],
        liveLink: "https://afghanistanweather.vercel.app/",
        githubLink: "https://github.com/erfanesmati1/afghanistan-weather"
    }

];

/* =========================================
   THEME AND ACCENT CONTROLS
========================================= */

const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const accentToggle = document.getElementById("accent-toggle");

function savePreference(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        // Appearance remains usable for this visit if storage is unavailable.
    }
}

function syncAppearanceControls() {
    const theme = root.dataset.theme === "light" ? "light" : "dark";
    const accent = root.dataset.accent === "green" ? "green" : "blue";

    if (themeToggle) {
        const icon = themeToggle.querySelector("i");
        const nextTheme = theme === "dark" ? "light" : "dark";
        themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
        themeToggle.title = `Switch to ${nextTheme} mode`;
        if (icon) {
            icon.classList.toggle("fa-sun", theme === "dark");
            icon.classList.toggle("fa-moon", theme === "light");
        }
    }

    if (accentToggle) {
        const nextAccent = accent === "blue" ? "green" : "blue";
        const accentName = accent[0].toUpperCase() + accent.slice(1);
        accentToggle.setAttribute("aria-label", `Switch accent color to ${nextAccent}`);
        accentToggle.title = `Accent color: ${accentName}`;
        const label = accentToggle.querySelector(".accent-name");
        if (label) label.textContent = accentName;
    }
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
        savePreference("portfolio-theme", root.dataset.theme);
        syncAppearanceControls();
    });
}

if (accentToggle) {
    accentToggle.addEventListener("click", () => {
        root.dataset.accent = root.dataset.accent === "green" ? "blue" : "green";
        savePreference("portfolio-accent", root.dataset.accent);
        syncAppearanceControls();
    });
}

syncAppearanceControls();

/* =========================================
   LOAD PROJECTS
========================================= */

const projectsContainer = document.querySelector(".projects-container");

function loadProjects() {

    if (!projectsContainer) return;

    projectsContainer.innerHTML = "";

    projects.forEach((project) => {

        const projectCard = document.createElement("article");

        projectCard.className = "project-card";

        projectCard.innerHTML = `
            <div class="project-image">

                <img
                    src="${project.image}"
                    alt="${project.title} project preview"
                    loading="lazy"
                >

                <div class="project-overlay">
                    <span>
                        <i class="fa-solid fa-arrow-up-right-from-square"></i>
                        View Project
                    </span>
                </div>

            </div>

            <div class="project-content">

                <span class="project-number">
                    PROJECT ${project.number}
                </span>

                <h3>${project.title}</h3>

                <p>
                    ${project.description}
                </p>

                <div class="project-tech">

                    ${project.technologies
                .map((technology) => `<span>${technology}</span>`)
                .join("")}

                </div>

                <div class="project-buttons">

                    <a
                        href="${project.liveLink}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="project-btn live-btn"
                    >
                        <i class="fa-solid fa-globe"></i>
                        Live Demo
                    </a>

                    <a
                        href="${project.githubLink}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="project-btn github-btn"
                    >
                        <i class="fa-brands fa-github"></i>
                        GitHub
                    </a>

                </div>

            </div>
        `;

        projectsContainer.appendChild(projectCard);

    });

}


/* Load projects when page starts */

loadProjects();

/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        // Change hamburger icon to X
        const icon = menuBtn.querySelector("i");

        if (icon) {
            if (navLinks.classList.contains("active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        }

    });


    // Close menu when clicking a navigation link
    const navItems = navLinks.querySelectorAll("a");

    navItems.forEach(function (item) {

        item.addEventListener("click", function () {

            navLinks.classList.remove("active");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        });

    });

}

/* =========================================
   TYPING EFFECT
========================================= */

const typingElement = document.querySelector(".typing");

const typingWords = [
    "Frontend Development",
    "JavaScript",
    "Responsive Web Design",
    "Software Engineering",
    "Learning Cybersecurity"
];

let wordIndex = 0;
let characterIndex = 0;

let isDeleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentWord = typingWords[wordIndex];

    if (isDeleting) {

        characterIndex--;

    } else {

        characterIndex++;

    }

    typingElement.textContent =
        currentWord.substring(0, characterIndex);


    let typingSpeed = isDeleting ? 50 : 90;


    /* When word is completely typed */

    if (!isDeleting && characterIndex === currentWord.length) {

        typingSpeed = 1800;

        isDeleting = true;

    }


    /* When word is completely deleted */

    else if (isDeleting && characterIndex === 0) {

        isDeleting = false;

        wordIndex++;

        if (wordIndex >= typingWords.length) {
            wordIndex = 0;
        }

        typingSpeed = 400;

    }


    setTimeout(typeEffect, typingSpeed);

}

typeEffect();


/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(
    ".section, .project-card, .skill-card, .journey-card, .contact-card"
);

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal-visible");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


revealElements.forEach((element) => {

    element.classList.add("reveal-element");

    revealObserver.observe(element);

});


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navigationLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

}


window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();


/* =========================================
   HEADER SCROLL EFFECT
========================================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* =========================================
   3D PROJECT CARD TILT
========================================= */

function enableProjectTilt() {

    const cards = document.querySelectorAll(".project-card");

    cards.forEach((card) => {

        card.addEventListener("mousemove", (event) => {

            if (window.innerWidth <= 850) return;

            const rect = card.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;

            const rotateX =
                ((y - centerY) / centerY) * -4;

            const rotateY =
                ((x - centerX) / centerX) * 4;


            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-6px)
            `;

        });


        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });

}

enableProjectTilt();


/* =========================================
   3D HERO VISUAL MOUSE MOVEMENT
========================================= */

const heroVisual = document.querySelector(".hero-visual");
const profileContainer = document.querySelector(".profile-container");

if (heroVisual && profileContainer) {

    heroVisual.addEventListener("mousemove", (event) => {

        if (window.innerWidth <= 850) return;

        const rect = heroVisual.getBoundingClientRect();

        const x =
            event.clientX - rect.left;

        const y =
            event.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateY =
            ((x - centerX) / centerX) * 8;

        const rotateX =
            ((y - centerY) / centerY) * -8;


        profileContainer.style.transform = `
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-5px)
        `;

    });


    heroVisual.addEventListener("mouseleave", () => {

        profileContainer.style.transform = "";

    });

}


/* =========================================
   SCROLL TO TOP
========================================= */

const scrollTopButton =
    document.getElementById("scroll-top");


if (scrollTopButton) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            scrollTopButton.classList.add("show");

        } else {

            scrollTopButton.classList.remove("show");

        }

    });


    scrollTopButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================
   CONTACT LINK PROTECTION
========================================= */

const externalLinks =
    document.querySelectorAll('a[target="_blank"]');

externalLinks.forEach((link) => {

    link.setAttribute("rel", "noopener noreferrer");

});


/* =========================================
   CONSOLE MESSAGE
========================================= */

console.log(
    "%c Welcome to Erfan's Portfolio!",
    "font-size:18px;font-weight:bold;"
);

console.log(
    "%cSoftware Engineering Student | Frontend Developer | Cybersecurity Learner",
    "font-size:13px;"
);
