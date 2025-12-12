window.addEventListener('load', function() {
    const loadingScreen = document.querySelector('.loading-screen');
    const enterBtn = document.getElementById('enterBtn');
    const loadingBar = document.querySelector('.loading-bar');
    const loadingText = document.querySelector('.loading-text');
    

    enterBtn.addEventListener('click', function() {
        enterBtn.style.display = 'none';
        loadingBar.style.display = 'block';
        loadingText.style.display = 'block';
        
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance('Welcome to my portfolio');
            utterance.rate = 0.9;
            utterance.pitch = 1.0;
            utterance.volume = 1.0;
            
            setTimeout(() => {
                const voices = speechSynthesis.getVoices();
                const preferredVoice = voices.find(voice => 
                    voice.lang.includes('en') && 
                    (voice.name.includes('Google') || voice.name.includes('Microsoft'))
                );
                if (preferredVoice) {
                    utterance.voice = preferredVoice;
                }
                speechSynthesis.speak(utterance);
            }, 100);
        }
        
        setTimeout(() => {
            loadingScreen.classList.add('fade-out');
        }, 2500);
    });
});

const header = document.querySelector("header");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section");

window.onscroll = () => {
    if (window.scrollY > 100) {
        navbar.classList.add("sticky");
    } else {
        navbar.classList.remove("sticky");
    }

    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove("active");
                document.querySelector('header nav a[href*=' + id + ']').classList.add("active");
            });
        };
    });
};

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-links");
const body = document.body;

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    
    if (navMenu.classList.contains("active")) {
        body.style.overflow = "hidden";
    } else {
        body.style.overflow = "auto";
    }
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        body.style.overflow = "auto";
    });
});

document.addEventListener("click", (e) => {
    if (navMenu.classList.contains("active") && 
        !navMenu.contains(e.target) && 
        !hamburger.contains(e.target)) {
        navMenu.classList.remove("active");
        body.style.overflow = "auto";
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#' || targetId === '') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetElement.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

const typingText = document.querySelector(".typing-text");
const words = ["VFX video Editor", "UI/UX Designer","programmer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(type, 2000); // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, 500); // Pause before typing new word
    } else {
        setTimeout(type, isDeleting ? 100 : 200); // Typing speed
    }
}

document.addEventListener("DOMContentLoaded", () => {
    type();
    loadProjects();
});

function loadProjects() {
    const defaultProjects = [
        {
            title: "VFX & Video Editing",
            description: "Creative visual effects and professional video editing projects.",
            tags: ["VFX", "Editing", "Creativity"],
            imageText: "VFX"
        },
        {
            title: "Portfolio Website",
            description: "Personal portfolio showcasing skills in Web Development and UI/UX.",
            tags: ["HTML & CSS", "JS", "UI/UX"],
            imageText: "Portfolio"
        },
        {
            title: "Programming Projects",
            description: "Software solutions built with C/C++, Java, and Python.",
            tags: ["C/C++", "Java", "Python"],
            imageText: "Code"
        }
    ];

    localStorage.setItem('portfolio_projects', JSON.stringify(defaultProjects));
    
    if (!localStorage.getItem('portfolio_projects')) {
        localStorage.setItem('portfolio_projects', JSON.stringify(defaultProjects));
    }

    const projects = JSON.parse(localStorage.getItem('portfolio_projects'));
    const projectsContainer = document.querySelector('.projects-grid');
    
    if(projectsContainer) {
        projectsContainer.innerHTML = '';
        
        projects.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.classList.add('project-card');
            
            projectCard.innerHTML = `
                <div class="project-image">
                    <div class="img-placeholder">${project.imageText}</div>
                </div>
                <div class="project-info">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="tags">
                        ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <a href="#"><i class="fas fa-external-link-alt"></i> Live</a>
                        <a href="#"><i class="fab fa-github"></i> Code</a>
                    </div>
                </div>
            `;
            
            projectsContainer.appendChild(projectCard);
        });
    }
}

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Always prevent default, handle manually
        
        const emailInput = this.querySelector('input[name="email"]');
        const messageInput = this.querySelector('textarea[name="message"]');
        const submitButton = this.querySelector('button[type="submit"]');
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();
        
        const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        
        if (!emailPattern.test(email)) {
            alert("Security Alert: Invalid Email ID format. Please enter a valid email address.");
            emailInput.focus();
            return false;
        }


        submitButton.textContent = "Sending...";
        submitButton.disabled = true;

        const formData = new FormData(this);

        fetch(this.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                alert("✓ Message Sent Successfully! Thank you for reaching out.");
                contactForm.reset();
            } else {
                return response.json().then(data => {
                    throw new Error(data.error || 'Form submission failed');
                });
            }
        })
        .catch(error => {
            alert("✗ Oops! There was a problem sending your message. Please try again or email directly.");
            console.error('Form error:', error);
        })
        .finally(() => {
            submitButton.textContent = "Send Message";
            submitButton.disabled = false;
        });
    });
}
